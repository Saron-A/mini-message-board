const db = require("../db/queries");
// set up controllers for each route

const getAllMessages = async (req, res) => {
  const messages = await db.getAllMessages();
  res.send("Messages: " + messages.map((msg) => msg.username, msg.text));
};

const postMessage = async (req, res) => {
  const { message } = req.body;
  await db.postMessage(message);
};

module.exports = { getAllMessages, postMessage };
