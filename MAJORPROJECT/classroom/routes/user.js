const express = require("express");
const router = express.Router();

//USERS
//Index - users
router.get("/", (req, res) => {
  // /users in the server.js file replaces the / with /users
  res.send("GET for users");
});

//Show - users
router.get("/:id", (req, res) => {
  // /users in the server.js file replaces the /:id with /users/:id and so on
  res.send("GET for user id");
});

// POST - users
router.post("/", (req, res) => {
  res.send("POST for users");
});

//DELETE - users
router.delete("/:id", (req, res) => {
  res.send("DELETE for user id");
});

module.exports = router;
