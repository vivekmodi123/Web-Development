const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");
const express = require("express");
const app = express();
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");
const { resolveAny } = require("dns/promises");

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true })); //since we are sending patch request and to parse data coming from form
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "delta_app",
  password: "peB865%132B&",
});

// try {
//   connection.query("SHOW TABLES", (err, result) => {
//     if (err) throw err;
//     console.log(result);
//     console.log(result.length);
//     console.log(result[0]);
//   });
// } catch (err) {
//   console.log(err);
// }

// let q = "INSERT INTO user(id, username, email, password) VALUES (?, ?, ?, ?)";
// let user = ["123", "random_user2", "random@gmail.com", "random@123"];

// try {
//   connection.query(q, user, (err, result) => {
//     if (err) throw err;
//     console.log(result);
//     console.log(result.length);
//     console.log(result[0]);
//   });
// } catch (err) {
//   console.log(err);
// }

// //inserting new data manually
// let q = `INSERT INTO user(id, username, email, password) VALUES ?`;
// let users = [
//   ["123e", "random_user2e", "random@gmail.come", "random@123e"],
//   ["123f", "random_user2f", "random@gmail.comf", "random@123f"],
// ];

// try {
//   connection.query(q, [users], (err, result) => {
//     if (err) throw err;
//     console.log(result);
//     console.log(result.length);
//     console.log(result[0]);
//   });
// } catch (err) {
//   console.log(err);
// }

let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    // avatar: faker.image.avatar(),
    faker.internet.password(),
    // faker.date.birthdate(),
    // faker.date.past(),
  ];
};

//inserting new data of 100 users usimg faker
// let q = `INSERT INTO user(id, username, email, password) VALUES ?`;
// let data = [];
// for (let i = 0; i <= 100; i++) {
//   data.push(getRandomUser());
// }

// try {
//   connection.query(q, [data], (err, result) => {
//     if (err) throw err;
//     console.log(result);
//     console.log(result.length);
//     console.log(result[0]);
//   });
// } catch (err) {
//   console.log(err);
// }

// connection.end();

//home route
app.get("/", (req, res) => {
  let q = `SELECT count(*) FROM user`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      // console.log(result[0]["count(*)"]);
      let count = result[0]["count(*)"];
      // res.send(result[0]);
      res.render("home.ejs", { count });
    });
  } catch (err) {
    console.log(err);
    res.send("some error in database");
  }

  // res.send("welcome to homepage !!!");
});

//show route
app.get("/user", (req, res) => {
  let q = `SELECT *FROM user`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      // console.log(result);
      // res.send(result);
      let user = result;
      res.render("user.ejs", { user });
    });
  } catch (err) {
    console.log(err);
    res.send("some error in database");
  }
});

//edit route
app.get("/user/:id/edit", (req, res) => {
  let { id } = req.params;
  let q = `SELECT *FROM user WHERE id = '${id}'`;
  // console.log(id);
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      // console.log(result[0]);
      let user = result[0];
      res.render("editform.ejs", { user });
    });
  } catch (err) {
    console.log(err);
    res.send("some error in database");
  }
  // res.render("editform.ejs");
});

//update (DB) route
app.patch("/user/:id", (req, res) => {
  // res.send("updated");
  let { id } = req.params;
  let { password: formPass, username: newUsername } = req.body;
  let q = `SELECT *FROM user WHERE id = '${id}'`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      if (formPass != user.password) {
        res.send("WRONG password");
      } else {
        let q2 = `UPDATE user SET username = '${newUsername}' WHERE id = '${id}' `;
        connection.query(q2, (err, result) => {
          if (err) throw err;
          // res.send(result);
          res.redirect("/user");
        });
      }
      // res.send(user);
    });
  } catch (err) {
    console.log(err);
    res.send("some error in database");
  }
});

app.post("/user", (req, res) => {
  // res.send("add new user");
  let userID = uuidv4();
  res.render("newUser.ejs", { userID });
});

app.post("/user/:id", (req, res) => {
  let { id } = req.params;
  let { usr, pwd, email } = req.body;
  let data = [id, usr, email, pwd];
  let q = `INSERT INTO user {id,username,email,password} VALUES (?,?,?,?)`;
  console.log(typeof id, usr, pwd, email);
  // console.log(id);
  // res.send("everything is ok");
  connection.query(q, data, (err, result) => {
    try {
      res.send("welcome!! you have joined us.");
    } catch (err) {
      res.send(err);
    }
  });
});

app.listen("8080", () => {
  console.log("server is listening to port 8080");
});
