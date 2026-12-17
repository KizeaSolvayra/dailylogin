import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';

export const SESSION_COOKIE_NAME = 'checkin_session';
const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

let cachedOAuthClient = null;
let cachedClientId = null;

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is not configured');
  }
  return secret;
}

function getOAuthClient() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) {
    throw new Error('GOOGLE_CLIENT_ID environment variable is not configured');
  }
  if (!cachedOAuthClient || cachedClientId !== clientId) {
    cachedOAuthClient = new OAuth2Client(clientId);
    cachedClientId = clientId;
  }
  return { client: cachedOAuthClient, clientId };
}

export function signSessionToken(userId) {
  return jwt.sign({ sub: String(userId) }, getJwtSecret(), {
    algorithm: 'HS256',
    expiresIn: '7d',
  });
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return null;
  try {
    const decoded = jwt.verify(token, getJwtSecret(), {
      algorithms: ['HS256'],
    });
    return decoded && decoded.sub ? { userId: String(decoded.sub) } : null;
  } catch {
    return null;
  }
}

export function getSessionCookieOptions() {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE_MS,
  };
}

export function getClearCookieOptions() {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    path: '/',
  };
}

const VALID_GOOGLE_ISSUERS = new Set([
  'accounts.google.com',
  'https://accounts.google.com',
]);

/**
 * Verify a Google ID token (credential) and return normalized profile data.
 */
export async function verifyGoogleCredential(credential) {
  const { client, clientId } = getOAuthClient();
  const ticket = await client.verifyIdToken({
    idToken: credential,
    audience: clientId,
  });

  const payload = ticket.getPayload();
  if (!payload || !payload.sub || !payload.email) {
    throw new Error('Token Google tidak memiliki profil yang lengkap');
  }

  if (!VALID_GOOGLE_ISSUERS.has(payload.iss)) {
    throw new Error('Issuer token Google tidak valid');
  }

  if (payload.email_verified === false) {
    throw new Error('Email Google belum terverifikasi');
  }

  return {
    googleId: payload.sub,
    email: payload.email,
    name: payload.name || payload.email.split('@')[0],
    avatarUrl: payload.picture || '',
  };
}
