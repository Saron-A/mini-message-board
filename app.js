require("dotenv").config();

const express = require("express");
const app = express();
const path = require("path");

const PORT = process.env.PORT || 3000;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

// routes
app.get("/", (req, res) => {
  res.render("index", { title: "Mini Message Board", messages: messages });
});
// app.get("/new", (req, res) => {});

app.listen(PORT, (err) => {
  if (err) throw err;

  console.log(`Server is running on port ${PORT}`);
});
