require('dotenv').config();
const { db } = require('../config/db');

async function main() {
  const todos = await db.findAll();
  console.log(`Database (${db.driver}): ${db.location}`);
  console.log(`Total todos: ${todos.length}\n`);
  console.table(todos);
  await db.close();
}

main().catch((err) => {
  console.error('[DB Inspect] Gagal membaca database:', err);
  process.exit(1);
});
