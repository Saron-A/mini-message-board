const pool = require("./pool.js");
// define queries

const getAllMessages = async () => {
  const { rows } = await pool.query("SELECT * FROM messages");
  return rows;
};

const postMessage = async (queries) => {
  const { message, username } = queries;
  await pool.query("INSERT INTO messages (message, username) VALUES($1, $2)", [
    message,
    username,
  ]);
};

module.exports = { getAllMessages, postMessage };
