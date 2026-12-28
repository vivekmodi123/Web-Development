const express = require("express");
const app = express();
const ExpressError = require("./ExpressError");

app.get("/admin", (req, res) => {
  throw new ExpressError(403, "ACCESS TO ADMIN IS FORBIDDEN!!!");
});

app.use((err, req, res, next) => {
  let { status, message } = err;
  console.log(err);
  res.status(status).send(message);
});

app.listen("8080", () => {
  console.log("server is listening on 8080");
});
