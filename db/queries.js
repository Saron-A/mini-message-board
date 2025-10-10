const pool = require("/pool");
// define queries

const readMessages = async () => {
  const { rows } = await pool.query("SELECT * FROM messages");
  return rows;
};

const postMessage = async (message) => {
  await pool.query("INSERT INTO messages VALUES($1)", [message]);
};

module.export = { readMessages, postMessage };
