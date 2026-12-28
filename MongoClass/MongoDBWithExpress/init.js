const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
  .then(() => {
    console.log("connection successful");
  })
  .catch((err) => console.log(err));

async function main() {
  // await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
  await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}

let allChats = [
  {
    from: "ab",
    to: "cd",
    msg: "how are you?",
    created_at: new Date(),
  },
  {
    from: "ef",
    to: "gh",
    msg: "when did you come to Lucknow?",
    created_at: new Date(),
  },
  {
    from: "ij",
    to: "kl",
    msg: "see you soon!",
    created_at: new Date(),
  },
  {
    from: "mn",
    to: "op",
    msg: "all fine.what about you?",
    created_at: new Date(),
  },
  {
    from: "qr",
    to: "st",
    msg: "let's meet at the cafe.",
    created_at: new Date(),
  },
];
Chat.insertMany(allChats);
