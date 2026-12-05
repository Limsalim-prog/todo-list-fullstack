require('dotenv').config();
const app = require('./app');
const { db } = require('./config/db');

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await db.init();
    app.listen(PORT, () => {
      console.log(`[Server] Backend Todo List berjalan di http://localhost:${PORT}`);
      console.log(`[DB] Driver aktif: ${db.driver} (${db.location})`);
    });
  } catch (err) {
    console.error('[DB] Gagal menginisialisasi database:', err);
    process.exit(1);
  }
}

startServer();
