const express = require("express");
const app = express();
const port = 8080;

app.use(express.urlencoded({extended : true}));//middleware
app.use(express.json());//middleware


app.get("/register",(req,res)=>{
    let {user,pwd} = req.query;//to get it printed by hoppscotch, add key-value pairs in query parameters on hoppscotch
     console.log(req.query);
    res.send(`standard GET response. Welcome ${user}!`);
});

app.post("/register",(req,res)=>{
    
    let {user,pwd} = req.body;
    res.send(`standard POST response. Welcome ${user}!`);
    console.log(req.body);
    console.log(user);
    console.log(pwd);

});
app.listen(port,()=>{
    console.log("listening now");
    
});