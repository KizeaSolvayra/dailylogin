export const APP_CONFIG = {
  googleClientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || '',
  itchIoUrl: import.meta.env.VITE_ITCH_IO_URL || 'https://itch.io',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'halo@contohgame.id',
  gameTitle: 'JEJAK SANG SAKA',
};

export function hasConfiguredGoogleClient() {
  return (
    Boolean(APP_CONFIG.googleClientId) &&
    !APP_CONFIG.googleClientId.includes('your-google-oauth-client-id')
  );
}
