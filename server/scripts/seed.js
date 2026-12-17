import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../lib/db.js';
import { Reward } from '../models/Reward.js';
import { Setting } from '../models/Setting.js';

async function seed() {
  const isProd = process.env.NODE_ENV === 'production';

  const codes = {
    3: process.env.REWARD_CODE_DAY_3,
    7: process.env.REWARD_CODE_DAY_7,
    11: process.env.REWARD_CODE_DAY_11,
  };

  if (isProd && (!codes[3] || !codes[7] || !codes[11])) {
    throw new Error(
      'REWARD_CODE_DAY_3, REWARD_CODE_DAY_7, dan REWARD_CODE_DAY_11 wajib diisi di production.'
    );
  }

  await connectDB();

  const rewards = [
    {
      day: 3,
      code: codes[3] || 'MERDEKA-HARI-03',
      title: 'Bekal Pejuang — Hari 3',
      description: 'Item bekal awal di dalam game untuk membantumu memulai perjalanan.',
      active: true,
    },
    {
      day: 7,
      code: codes[7] || 'GARUDA-HARI-07',
      title: 'Lencana Merah Putih — Hari 7',
      description: 'Lencana khusus edisi 17 Agustus untuk karakter di dalam game.',
      active: true,
    },
    {
      day: 11,
      code: codes[11] || 'NUSANTARA-HARI-11',
      title: 'Panji Kemerdekaan — Hari 11',
      description: 'Hadiah puncak penyelesaian 11 hari perjalanan check-in.',
      active: true,
    },
  ];

  for (const reward of rewards) {
    await Reward.findOneAndUpdate(
      { day: reward.day },
      { $set: reward },
      { upsert: true, new: true }
    );
  }

  await Setting.findOneAndUpdate(
    { key: 'event' },
    { $setOnInsert: { key: 'event', eventOpen: true } },
    { upsert: true, new: true }
  );

  console.log('Seed selesai: 3 reward (hari 3, 7, 11) dan pengaturan event tersimpan.');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed gagal:', err.message);
  process.exit(1);
});
