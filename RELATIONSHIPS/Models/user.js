const mongoose = require("mongoose");
const { Schema } = mongoose;
main()
  .then(() => console.log("connection successful"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
}
//lines from main above copied from mongoose docs

const userSchema = new Schema({
  username: String,
  //we can also create the addresses schema in other files and embed it here
  addresses: [
    {
      _id: false,
      location: String,
      city: String,
    },
  ],
});

const User = mongoose.model("User", userSchema);

const addUsers = async () => {
  let user1 = new User({
    username: "sherlockholmes",
    addresses: [
      {
        location: "221B Baker Street",
        city: "London",
      },
    ],
  });
  user1.addresses.push({ location: "P32 WallStreet", city: "London" });
  let result = await user1.save();
  console.log(result); //new ids are created for the user as well as for the individual addresses since the addresses schema has been declared. To stop it from happening, declare _id: false in the addresses schema.
};

addUsers();
