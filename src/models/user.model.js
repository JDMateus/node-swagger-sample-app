import db from '#src/config/db';

export const createUsersTable = () => {
  db.prepare(
    `
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL
    )
  `
  ).run();
};

export const getById = id => {
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
  return user;
};

export const getAll = () => {
  const users = db.prepare('SELECT * FROM users').all();
  return users;
};

export const create = email => {
  const result = db.prepare('INSERT INTO users (email) VALUES (?)').run(email);
  return { id: Number(result.lastInsertRowid), email };
};

export const update = (id, email) => {
  const result = db.prepare('UPDATE users SET email = ? WHERE id = ?').run(email, id);
  return result;
};

export const remove = id => {
  const result = db.prepare('DELETE FROM users WHERE id = ?').run(id);
  return result;
};
