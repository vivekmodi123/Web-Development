const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
const ExpressError = require("./ExpressError");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true })); //to parse data from post method required in create route
app.use(methodOverride("_method"));

main()
  .then(() => {
    console.log("connection successful");
  })
  .catch((err) => console.log(err));

async function main() {
  // await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
  await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}

// let chat1 = new Chat({
//   from: "neha",
//   to: "priya",
//   msg: "send me your exam sheets",
//   created_at: new Date(),
// });

// chat1.save().then((res) => {
//   console.log(res);
// });

//index route
app.get(
  "/chats",
  asyncWrap(async (req, res, next) => {
    // try {
    //   let chats = await Chat.find();
    //   // console.log(chats);
    //   res.render("index.ejs", { chats });
    // } catch (err) {
    //   next(err);
    // }
    let chats = await Chat.find();
    // console.log(chats);
    res.render("index.ejs", { chats });
  }),
);

//new route
app.get("/chats/new", (req, res) => {
  // throw new ExpressError(404, "Page not found"); //used error handling middleware on synchronous function
  res.render("new.ejs");
});

//create route
app.post(
  "/chats",
  asyncWrap(async (req, res, next) => {
    let { from, to, msg } = req.body;
    let newChat = new Chat({
      from: from,
      to: to,
      msg: msg,
      created_at: new Date(),
    });
    // console.log(newChat);
    await newChat.save(); //create a new msg/chat in which no sender and receiver. it gives a validation error.
    res.redirect("/chats");
  }),
);

function asyncWrap(fn) {
  return function (req, res, next) {
    fn(req, res, next).catch((err) => next(err));
  };
}
//NEW - Show Route
app.get(
  "/chats/:id",
  asyncWrap(async (req, res, next) => {
    // try {
    //try-catch handles the id cast problem if id is not castable
    //   let { id } = req.params;
    //   let chat = await Chat.findById(id);
    //   if (!chat) {
    //     //it handles the problem if chat is empty
    //     // throw new ExpressError(404, "Chat not found");//error handling ineffective here
    //     next(new ExpressError(404, "Chat not found")); //error handling for async functions. here, express does not call error handler by default so we have to use next
    //   }
    //   res.render("edit.ejs", { chat });
    // } catch (err) {
    //   next(err);
    // }
    let { id } = req.params; //for asyncWrap. similarly, we can use it for other async functions.
    let chat = await Chat.findById(id);
    if (!chat) {
      next(new ExpressError(404, "Chat not found")); //error handling for async functions. here, express does not call error handler by default so we have to use next
    }
    res.render("edit.ejs", { chat });
  }),
);

//edit route
app.get(
  "/chats/:id/edit",
  asyncWrap(async (req, res, next) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", { chat });
  }),
);

//update route
app.put(
  "/chats/:id",
  asyncWrap(async (req, res, next) => {
    let { id } = req.params;
    let { msg: newMsg } = req.body;
    console.log(newMsg);
    let updatedChat = await Chat.findByIdAndUpdate(
      id,
      { msg: newMsg },
      { runValidators: true, new: true },
    );
    console.log(updatedChat);
    res.redirect("/chats");
  }),
);

//destroy route
app.delete(
  "/chats/:id",
  asyncWrap(async (req, res, next) => {
    let { id } = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/chats");
  }),
);
app.get("/", (req, res) => {
  res.send("root is working");
});

const handleValidationErr = (err) => {
  console.log("This was a Validation Error.");
  console.dir(err.message);
  return err;
};
app.use((err, req, res, next) => {
  console.log(err.name);
  if (err.name === "ValidationError") err = handleValidationErr(err);
  next(err);
});

//Error handling middleware
app.use((err, req, res, next) => {
  let { status = 500, message = "Something broke" } = err;
  res.status(status).send(message);
});

app.listen(8080, () => {
  console.log("server is listening on port 8080");
});
