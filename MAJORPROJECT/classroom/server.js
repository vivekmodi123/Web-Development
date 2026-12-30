const express = require("express");
const app = express();
const users = require("./routes/user.js");
const posts = require("./routes/post.js");
const cookieParser = require("cookie-parser"); //for sending

app.use(cookieParser("secretcode")); // a secret code is used to sign the cookies.

//sending signed cookies
app.get("/getsignedcookie", (req, res) => {
  res.cookie("made-in", "India", { signed: true }); //if the value "India" is changed in the browser manually, empty object is returned by req.signedCookies() method in case of complete change made in verify route after refreshing, and  {made-in : false} is returned by req.signedCookies() method in case of small change made in getsignedcookies route and then checking verify route.
  res.send("signed cookie sent");
});

//verifying signed cookies
app.get("/verify", (req, res) => {
  console.log(req.signedCookies); //for signed cookies
  // console.log(req.cookies); //for unsigned cookies
  // res.send(req.signedCookies);
  res.send("checking for signed cookies.");
});

app.get("/getcookies", (req, res) => {
  res.cookie("greet", "namaste");
  res.cookie("country", "India");
  res.cookie("continent", "asia");

  res.send("sent you some cookies!");
});

app.get("/greet", (req, res) => {
  let { name = "anonymous" } = req.cookies; //cookie parser is required for extracting the values from req.cookies. this line shows that if a name-value pair is already stored as cookies, then the variable name accesses the value.
  res.send(`Hi, I'm ${name}.`);
});
app.get("/", (req, res) => {
  console.dir(req.cookies); //cookie parser is required for extracting the values from req.cookies
  res.send("Hi, I am root!");
});

//app.use("/", users); //if this is used, all routes in the user.js file must have beginning like /users
app.use("/users", users); //all routes with /users are matched with those in users or user.js file

app.use("/posts", posts);
app.listen(3000, () => {
  console.log("server is listening on port 3000");
});
