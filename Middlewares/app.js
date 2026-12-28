const express = require("express");
const app = express();
const ExpressError = require("./ExpressError");

//middleware ends the request-response cycle and that no next app.get() is executed. middlewraes always respond whether the path is wrong or right.
// app.use((req, res, next) => {
//   //write localhost:8080/random?query=abcd
//   let { query } = req.query;
//   console.log(query);
//   console.log("Hi, I am 1st middleware.");
//   // res.send("middleware finished.");
//   next();
//   //developers also write: return next(), to avoid anything excuting after this next function.
//   console.log("this is after next");
//   //this is logged to the screen after the response of the next function(here, the middlewre function below) but this way of writing code is not preferred.
// });

// app.use((req, res, next) => {
//   console.log("Hi, I am 2nd middleware.");
//   next();
// });

//utility middleware // if middlewares written below the app.listen() at the end of the file, it will not be executed.
//logger
// app.use((req, res, next) => {
//   req.time = new Date(Date.now()).toString(); //this is self made parameter/method
//   console.log(req.method, req.hostname, req.path, req.time);
//   next();
// });

// app.use("/random", (req, res, next) => {
//   console.log("I am only for random.");
// });

//api token as query string
// app.use("/api", (req, res, next) => {
//   let { token } = req.query; //type localhost:8080/api?token=giveaccess in browser for this
//   if (token === "giveaccess") next();
//   res.send("ACCESS DENIED!");
// });

// app.get("/api", (req, res) => {
//   res.send("data");
// });

// multiple middlwares
// const checkToken = (req, res, next) => {
//   let { token } = req.query; //type localhost:8080/api?token=giveaccess in browser for this
//   if (token === "giveaccess") next();
//   res.send("ACCESS DENIED!");
// };
// app.get("/api", checkToken, (req, res) => {
//   res.send("data");
// });

// app.get("/", (req, res) => {
//   res.send("It's root.");
// });

// app.get("/random", (req, res) => {
//   res.send("Just a random page");
// });

// app.use((req, res) => {
//   //if no routes match the routes above, this middleware is executed.
//   res.status(404).send("Page not found");
// });

// app.get("/wrong", (req, res) => {
//   abcd = abcd;
// });

// ---------------handling errors---------------
const checkToken = (req, res, next) => {
  let { token } = req.query; //type localhost:8080/api?token=giveaccess in browser for this
  if (token === "giveaccess") next();
  // throw new Error("ACCESS DENIED!"); //self made error using default error//this throw error generates a new error
  throw new ExpressError(401, "ACCESS DENIED!"); //self made error using expresserror(file created)//this throw error generates a new error
};
app.get("/api", checkToken, (req, res) => {
  res.send("data");
});

app.get("/", (req, res) => {
  res.send("It's root.");
});

app.get("/random", (req, res) => {
  res.send("Just a random page");
});

app.get("/err", (req, res) => {
  abcd = abcd;
});

// app.use((err, req, res, next) => {
//   //custom error handler
//   console.log("----error1 middleware----");
//   // next(err); //the next() of error handling middleware will search for non-error handling middleware and thus the function below with response "page not found" is executed.
//   //if we don't want to execute the next non-error handling middleware, we have to write next(err) to trigger express default error handler or another custom error handler
//   res.send(err);
// });
// app.use((err, req, res, next) => {
//   //custom error handler
//   console.log("----error2 middleware----");
//   next(err);
// });

app.use((err, req, res, next) => {
  let { status = 500, message = "SOME ERROR OCCURRED" } = err;
  res.status(status).send(message);
  //response object has status=401 and message=ACCESS DENIED as generated above.so the message is printed on the browser screen when token=giveaccessnot but when loclahost:8080/err, no error status is defined by line abcd=abcd. so,error status is undefined and we give default value for status = 500 and message = "SOME ERROR OCCURRED" and a different message is printed on browser screen--"abcd is not defined"
});

// app.use((req, res) => {
//   res.status(404).send("Page not found");
// });

app.listen(8080, () => {
  console.log("server is listening on port 8080");
});
