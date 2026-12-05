require('dotenv').config();
const { db } = require('../config/db');

async function main() {
  await db.init();
  const todos = await db.findAll();
  console.log(`[DB Init] Driver: ${db.driver} (${db.location})`);
  console.log(`[DB Init] Tabel todos siap. Jumlah data saat ini: ${todos.length}`);
  await db.close();
}

main().catch((err) => {
  console.error('[DB Init] Gagal:', err);
  process.exit(1);
});
