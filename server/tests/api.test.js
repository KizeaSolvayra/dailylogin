import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { createApp } from '../app.js';
import { User } from '../models/User.js';
import { Checkin } from '../models/Checkin.js';
import { Reward } from '../models/Reward.js';
import { Setting } from '../models/Setting.js';

let mongod;
let app;
let fakeNow = new Date('2026-08-17T03:00:00.000Z'); // 10:00 WIB

function setFakeDate(isoString) {
  fakeNow = new Date(isoString);
}

async function seedTestRewards() {
  await Reward.insertMany([
    { day: 3, code: 'CODE-HARI-03', title: 'Reward 3', active: true },
    { day: 7, code: 'CODE-HARI-07', title: 'Reward 7', active: true },
    { day: 11, code: 'CODE-HARI-11', title: 'Reward 11', active: true },
  ]);
  await Setting.create({ key: 'event', eventOpen: true });
}

async function loginAgent(customApp, credential = 'valid-user-1', timezone = 'Asia/Jakarta') {
  const agent = request.agent(customApp);
  const res = await agent
    .post('/api/auth/google')
    .send({ credential, timezone });
  return { agent, res };
}

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  process.env.JWT_SECRET = 'test-jwt-secret-key-minimum-32-characters-long';
  process.env.GOOGLE_CLIENT_ID = 'test-google-client-id';
  process.env.CLIENT_ORIGIN = 'http://localhost:5173';

  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());

  app = createApp();
  app.locals.nowProvider = () => fakeNow;
  app.locals.verifyGoogleCredential = async (credential) => {
    if (credential === 'invalid-token') {
      throw new Error('Invalid Google ID token');
    }
    return {
      googleId: `google-${credential}`,
      email: `${credential}@example.com`,
      name: `User ${credential}`,
      avatarUrl: 'https://example.com/avatar.png',
    };
  };
});

beforeEach(async () => {
  await Promise.all([
    User.deleteMany({}),
    Checkin.deleteMany({}),
    Reward.deleteMany({}),
    Setting.deleteMany({}),
  ]);
  await seedTestRewards();
  setFakeDate('2026-08-17T03:00:00.000Z');
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongod) {
    await mongod.stop();
  }
});

describe('API Integration Tests', () => {
  it('rejects unauthenticated requests to protected endpoints', async () => {
    const me = await request(app).get('/api/me');
    expect(me.status).toBe(401);
    expect(me.body.error.code).toBe('UNAUTHENTICATED');

    const progress = await request(app).get('/api/progress');
    expect(progress.status).toBe(401);

    const checkin = await request(app).post('/api/checkin').send({});
    expect(checkin.status).toBe(401);
  });

  it('logs in with valid Google token, locks timezone, and rejects invalid token', async () => {
    const bad = await request(app)
      .post('/api/auth/google')
      .send({ credential: 'invalid-token' });
    expect(bad.status).toBe(401);

    const { agent, res } = await loginAgent(app, 'rina', 'Asia/Makassar');
    expect(res.status).toBe(200);
    expect(res.body.user.timezone).toBe('Asia/Makassar');

    // Re-login with different timezone does not overwrite locked timezone
    const relogin = await agent
      .post('/api/auth/google')
      .send({ credential: 'rina', timezone: 'Asia/Jakarta' });
    expect(relogin.status).toBe(200);
    expect(relogin.body.user.timezone).toBe('Asia/Makassar');
  });

  it('performs daily check-in and rejects duplicate check-in on the same local date', async () => {
    const { agent } = await loginAgent(app, 'dimas', 'Asia/Jakarta');

    const first = await agent.post('/api/checkin').send({});
    expect(first.status).toBe(201);
    expect(first.body.progress.completedDays).toBe(1);
    expect(first.body.progress.checkedInToday).toBe(true);
    expect(first.body.newReward).toBeNull();

    const dup = await agent.post('/api/checkin').send({});
    expect(dup.status).toBe(409);
    expect(dup.body.error.code).toBe('ALREADY_CHECKED_IN');
    expect(dup.body.progress.completedDays).toBe(1);
  });

  it('handles parallel concurrent check-ins safely with only 1 recorded check-in', async () => {
    const { agent } = await loginAgent(app, 'concurrent-user', 'Asia/Jakarta');

    const [res1, res2] = await Promise.all([
      agent.post('/api/checkin').send({}),
      agent.post('/api/checkin').send({}),
    ]);

    const statuses = [res1.status, res2.status].sort();
    expect(statuses).toEqual([201, 409]);

    const progress = await agent.get('/api/progress');
    expect(progress.status).toBe(200);
    expect(progress.body.progress.completedDays).toBe(1);
  });

  it('continues progress without reset when days are skipped, and protects locked reward codes', async () => {
    const { agent } = await loginAgent(app, 'skipper', 'Asia/Jakarta');

    // Check-in Day 1 on Aug 17
    setFakeDate('2026-08-17T03:00:00.000Z');
    await agent.post('/api/checkin').send({});

    // Skip Aug 18 & Aug 19, check-in Day 2 on Aug 20 -> must NOT reset
    setFakeDate('2026-08-20T03:00:00.000Z');
    const day2 = await agent.post('/api/checkin').send({});
    expect(day2.status).toBe(201);
    expect(day2.body.progress.completedDays).toBe(2);

    // Check-in Days 3..6
    const dates = [
      '2026-08-21T03:00:00.000Z',
      '2026-08-22T03:00:00.000Z',
      '2026-08-23T03:00:00.000Z',
      '2026-08-25T03:00:00.000Z',
    ];
    for (const d of dates) {
      setFakeDate(d);
      const r = await agent.post('/api/checkin').send({});
      expect(r.status).toBe(201);
    }

    // At Day 6: Day 3 code visible, Day 7 and Day 11 codes MUST NOT be present
    const p6 = await agent.get('/api/progress');
    const rewards6 = p6.body.progress.rewards;
    expect(p6.body.progress.completedDays).toBe(6);
    expect(rewards6[0]).toMatchObject({ day: 3, unlocked: true, code: 'CODE-HARI-03' });
    expect(rewards6[1]).toMatchObject({ day: 7, unlocked: false });
    expect(rewards6[1].code).toBeUndefined();
    expect(rewards6[2]).toMatchObject({ day: 11, unlocked: false });
    expect(rewards6[2].code).toBeUndefined();

    // Day 7 unlocks CODE-HARI-07
    setFakeDate('2026-08-26T03:00:00.000Z');
    const day7 = await agent.post('/api/checkin').send({});
    expect(day7.status).toBe(201);
    expect(day7.body.newReward).toMatchObject({ day: 7, code: 'CODE-HARI-07' });
  });

  it('completes at day 11 and rejects further check-ins', async () => {
    const { agent } = await loginAgent(app, 'finisher', 'Asia/Jakarta');

    for (let i = 0; i < 11; i++) {
      const d = new Date(Date.UTC(2026, 7, 1 + i, 5, 0, 0));
      setFakeDate(d.toISOString());
      const res = await agent.post('/api/checkin').send({});
      expect(res.status).toBe(201);
    }

    // Day 12 attempt should return 409 COMPLETED
    setFakeDate('2026-08-15T05:00:00.000Z');
    const extra = await agent.post('/api/checkin').send({});
    expect(extra.status).toBe(409);
    expect(extra.body.error.code).toBe('COMPLETED');
    expect(extra.body.progress.completed).toBe(true);
    expect(extra.body.progress.rewards.map((r) => r.code)).toEqual([
      'CODE-HARI-03',
      'CODE-HARI-07',
      'CODE-HARI-11',
    ]);
  });

  it('respects closed event setting while keeping unlocked rewards readable', async () => {
    const { agent } = await loginAgent(app, 'event-user', 'Asia/Jakarta');
    for (let i = 0; i < 3; i++) {
      setFakeDate(new Date(Date.UTC(2026, 7, 1 + i, 5, 0, 0)).toISOString());
      await agent.post('/api/checkin').send({});
    }

    await Setting.findOneAndUpdate({ key: 'event' }, { eventOpen: false });

    setFakeDate('2026-08-10T05:00:00.000Z');
    const closedRes = await agent.post('/api/checkin').send({});
    expect(closedRes.status).toBe(403);
    expect(closedRes.body.error.code).toBe('EVENT_CLOSED');

    const progress = await agent.get('/api/progress');
    expect(progress.status).toBe(200);
    expect(progress.body.progress.eventOpen).toBe(false);
    expect(progress.body.progress.rewards[0].code).toBe('CODE-HARI-03');
  });

  it('deletes account and check-in history, and allows fresh start on re-login', async () => {
    const { agent } = await loginAgent(app, 'deleter', 'Asia/Jakarta');
    await agent.post('/api/checkin').send({});

    const del = await agent.delete('/api/me');
    expect(del.status).toBe(200);

    const meAfter = await agent.get('/api/me');
    expect(meAfter.status).toBe(401);

    const { agent: freshAgent } = await loginAgent(app, 'deleter', 'Asia/Jakarta');
    const progress = await freshAgent.get('/api/progress');
    expect(progress.status).toBe(200);
    expect(progress.body.progress.completedDays).toBe(0);
  });
});
