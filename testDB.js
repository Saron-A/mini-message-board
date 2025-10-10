const pool = require("./db/pool.js");

(async () => {
  try {
    require("dotenv").config();
    console.log("DB Password:", process.env.DB_PASSWORD);
    const messages = await pool.query("SELECT * FROM messages");
    console.log(messages);
  } catch (err) {
    console.error("Error fetching messages from DB:", err);
  }
})();
