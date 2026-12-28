const mongoose = require("mongoose");

main()
  .then((res) => {
    console.log("connection succesful");
    // console.log(res);
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/amazon");
}

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    maxLength: 20,
  },
  author: {
    type: String,
  },
  price: {
    type: Number,
    min: [1, "Price is too low for Amazon selling"],
  },
  discount: {
    type: Number,
    default: 0,
  },
  category: {
    type: String,
    enum: ["fiction", "non-fiction"],
  },
  genre: [String],
});

const Book = mongoose.model("Book", bookSchema);

Book.findByIdAndUpdate(
  "6ae7924fe93bbdc37677af9b",
  { price: -400 },
  { runValidators: true },
)
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err.errors.price.properties.message);
  });

// let book1 = new Book({
//   title: "Marvel Comics v2",
//   price: 600,
//   genre: ["comics", "superhero", "fiction"],
// category: "fiction", //"entertainment", "education", etc. not allowed since enum =  ["fiction", "non-fiction"]
// });
// let book2 = new Book({
//   title: "how to kill a Mockingbird",
//   author: "Harper Lee",
//   price: "5000", //if "abcd" given as a value to save using mongoose, it could not be casted to number.In JS, it could be done easily. But "299" would be casted using mongoose.
// });

// book1
//   .save()
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });
