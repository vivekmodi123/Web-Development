const express = require("express");
const app = express();
const users = require("./routes/user.js");
const posts = require("./routes/post.js");
const session = require("express-session"); //express-session
const flash = require("connect-flash");
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const sessionOptions = {
  secret: "mysupersecretstring",
  resave: false,
  saveUninitialized: true,
};
app.use(session(sessionOptions));
app.use(flash());
app.use((req, res, next) => {
  res.locals.successMsg = req.flash("success");
  res.locals.errorMsg = req.flash("error");
  next();
});
// app.get("/test", (req, res) => {//if a user opens multiple tabs in the browser requesting the same route, it is counted as a single session. That is why opening multiple tabs keeps you signed in if have done it on one tab of them.
//   res.send("test successful!");
// });

// app.get("/reqcount", (req, res) => {
//   if (req.session.count)
//     req.session.count++; //it counts the number of the requests(refresh of tab) made b/w server and client in a single session
//   else req.session.count = 1;

//   res.send(`You sent a request ${req.session.count} times.`);
// });

app.get("/register", (req, res) => {
  let { name = "anonymous" } = req.query; //if a request is made to localhost:3000/register?name=krish, name=krish is shown.
  // console.log(req.session);//req.session is an object.
  req.session.name = name; //we're adding the key 'name' to the session object.
  console.log(req.session.name);
  // res.send(name);
  if (name === "anonymous") req.flash("error", "user not registered!");
  else req.flash("success", "User registered successfully!"); //key=success to identify the msg(user reg successfully).

  res.redirect("/hello");
});

app.get("/hello", (req, res) => {
  // res.send(`hello,${req.session.name}`); //this 'name' is used after requesting /register route first and then /hello route beacause it is the same session.
  // console.log(req.flash("success")); //here, success is used to identify the msg(user registered successfully) and using it here means it will not appear in the browser as it can be displayed only once
  // res.locals.successMsg = req.flash("success");
  // res.locals.errorMsg = req.flash("error");

  res.render("page.ejs", { name: req.session.name }); //you don't need to pass msg: req.flash("success") into this render() as res.locals method will set variables accessible in page.ejs
});

app.listen(3000, () => {
  console.log("server listening on port 3000");
});
