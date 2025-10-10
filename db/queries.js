const pool = require("/pool");
// define queries

const getAllMessages = async () => {
  const { rows } = await pool.query("SELECT * FROM messages");
  return rows;
};

const postMessage = async (message) => {
  await pool.query("INSERT INTO messages VALUES($1)", [message]);
};

module.export = { getAllMessages, postMessage };
