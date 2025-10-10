const db = require("../db/queries");
const { body, validationResult } = require("express-validator");
// set up controllers for each route

const getAllMessages = async (req, res) => {
  try {
    const contents = await db.getAllMessages();
    console.log(contents);
    res.render("index", {
      title: "mini message board",
      messages: contents,
    });
  } catch (err) {
    console.error("Error fetching messages:", err);
    res.status(500).send("Server error");
  }
};

const accessForm = (req, res) => {
  res.render("form", {});
};

const postMessage = async (req, res) => {
  const { message, username } = req.body;
  await db.postMessage({ message, username });
  res.redirect("/");
};

module.exports = { getAllMessages, postMessage, accessForm };
