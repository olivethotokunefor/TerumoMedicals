import initSqlJs from "sql.js";
import fs from "fs";

const dbFile = "./contact.db";

const SQL = await initSqlJs({
  locateFile: (file) => `node_modules/sql.js/dist/${file}`,
});

const db = fs.existsSync(dbFile)
  ? new SQL.Database(fs.readFileSync(dbFile))
  : new SQL.Database();

db.run(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

export async function openDb() {
  const SQL = await initSqlJs({
    locateFile: (file) => `node_modules/sql.js/dist/${file}`,
  });
  return fs.existsSync(dbFile)
    ? new SQL.Database(fs.readFileSync(dbFile))
    : new SQL.Database();
}

export function saveMessage(name, email, message) {
  db.run("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)", [
    name,
    email,
    message,
  ]);
  fs.writeFileSync(dbFile, Buffer.from(db.export()));
}
