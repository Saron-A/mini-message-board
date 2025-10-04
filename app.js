require("dotenv").config();

const express = require("express");
const app = express();
const path = require("path");

const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true })); // to parse form data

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
app.get("/new", (req, res) => {
  res.render("form", {});
});
app.post("/new", (req, res) => {
  const { authorName, message } = req.body; // Destructure the form data
  messages.push({ text: message, user: authorName, added: new Date() }); // Add new message to the array
  res.redirect("/"); // Redirect to the homepage to see the new message
});

app.listen(PORT, (err) => {
  if (err) throw err;

  console.log(`Server is running on port ${PORT}`);
});
