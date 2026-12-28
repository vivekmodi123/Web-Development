const mongoose = require("mongoose");
// mongoose.connect("mongodb://127.0.0.1:27017/test");it is replaced by the similar line just after two lines

main()
  .then((res) => {
    console.log("connection succesful");
    // console.log(res);
  })
  .catch((err) => console.log(err));
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});

const User = mongoose.model("User", userSchema); //used to insert a document/class/model to the collection document
// const Employee = mongoose.model("Employee", userSchema);

// User.find({}).then((res) => {
//   console.log(res);
// });
// User.findOne({ age: { $gt: 47 } })
//   .then((res) => {
//     console.log(res);
//     // console.log(res[0]);
//     // console.log(res[0].name);
//     console.log(res.name);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// User.findOne({ _id: "6ac99dd5eb698792dde1add2" })
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// User.findById("6ac99dd5eb698792dde1add2")
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// User.insertMany([
//   { name: "Tony", email: "tony@gmail.com", age: 50 },
//   { name: "Bruce", email: "bruce@gmail.com", age: 47 },
//   { name: "Peter", email: "peter@gmail.com", age: 30 },
// ]).then((res) => {
//   console.log(res);
// });

// const user1 = new User({
//   //document created in memory
//   name: "Adam",
//   email: "adam@gmail.com",
//   age: 48,
// });
// const user2 = new User({
//   //document created in memory
//   name: "Eve",
//   email: "eve@google.com",
//   age: 48,
// });

// user1.save();
// user2
//   .save()
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// User.updateOne({ name: "Bruce" }, { age: 49 })
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });
// User.findOneAndUpdate({ name: "Bruce" }, { age: 100 }, { new: true })
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// User.findByIdAndUpdate("6acaf4c30269b33507636762", { age: 12 }).then((res) => {
//   console.log(res);
// });

User.findOneAndDelete({ _id: "6acaf4df2c41769074b8776f" }).then((res) => {
  console.log(res);
});
