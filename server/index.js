import 'dotenv/config';
import app from './app.js';
import { connectDB } from './lib/db.js';

const PORT = Number(process.env.PORT || 3001);

async function start() {
  if (process.env.MONGODB_URI) {
    try {
      await connectDB();
      console.log('MongoDB terhubung.');
    } catch (err) {
      console.warn('Peringatan: gagal terhubung ke MongoDB saat startup:', err.message);
    }
  } else {
    console.warn('Peringatan: MONGODB_URI belum diatur di .env.');
  }

  app.listen(PORT, () => {
    console.log(`Server API berjalan di http://localhost:${PORT}`);
  });
}

start();
