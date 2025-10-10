require("dotenv").config();

const express = require("express");
const app = express();
const path = require("path");
const messageController = require("./controllers/controller");

const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true })); // to parse form data

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// routes
app.get("/", messageController.getAllMessages);
app.get("/new", messageController.accessForm);
app.post("/new", messageController.postMessage);

app.listen(PORT, (err) => {
  if (err) throw err;

  console.log(`Server is running on port ${PORT}`);
});
