const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4 : uuidv4 } = require('uuid');
const methodOverride = require("method-override");


app.use(express.urlencoded({extended: true}));//middleware
app.use(methodOverride('_method'));


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

let posts = [
    {   id : uuidv4() , 
        username : "vivek",
        content : "I love coding!"
    },
    {   id : uuidv4() , 
        username : "tejas",
        content : "anything!"
    },
    {   id : uuidv4() , 
        username : "sidhartha",
        content : "hey!"
    }
];


app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
});

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});

app.post("/posts",(req,res)=>{
    // console.log(req.body);//in get method,the info is sent into params or query of request,but in post method,info is sent into body of request
    let {username, content} = req.body;
    let id = uuidv4();
    posts.push({id , username, content});
    // res.send("posts request working");  
    res.redirect("/posts") ;
});

app.get("/posts/:id",(req,res) => {
    let {id} = req.params;
    // console.log(id);
    // res.send("request accepted");
    let post = posts.find((p) => id === p.id);//here,p of posts is checked for id==p.id
    // console.log(post);
    res.render("show.ejs",{post});
});

app.patch("/posts/:id",(req,res)=>{//use hoppscotch for patch
    let {id} = req.params;
    console.log(id);
    let newContent = req.body.content;
    // console.log(newContent);
    let post = posts.find((p) => id === p.id);
    post.content = newContent;
    console.log(post);
    res.redirect("/posts");
});

app.get("/posts/:id/edit",(req,res) => {
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("editPost.ejs",{post});
});

app.delete("/posts/:id",(req,res)=>{
    let {id} = req.params;
     posts = posts.filter((p) => id !== p.id);//filtering the posts and then storing the rest posts not to be deleted
    // res.send("deleted successfully");
    res.redirect("/posts");
});

app.listen(port,()=>{
    console.log("listening on port",port);
});