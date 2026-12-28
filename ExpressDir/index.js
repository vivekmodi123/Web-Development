const express = require('express');
const app = express();//conventional name is app to receive the value returned by express function

// console.dir(app);//app is an object

// let port = 3000;
let port = 8080;


app.listen(port,()=>{//listen is a method to listen to incoming requests
    console.log(`app is listening on port ${port}`);
});

// app.use((req,res)=>{//app.use for sending the same response for every request
//     // console.log(req);
//     console.log("request received");
//     // res.send("this is a basic response.");
//     // res.send({
//     //     name : "Vivoo",
//     //     class : "yui",
//     //     sub : "Hindi"
//     // });
//     let code = "<h1>Fruits</h1> <ol><li>Apple</li><li>Orange</li></ol>";
//     res.send(code);
// })

app.get("/" , (req, res)=>{//for / route
    res.send("hello, i am root");

});

// app.get("/apple" , (req, res)=>{//for /apple route
//     res.send("So,you contacted apple path");

// });

// app.get("/orange" , (req, res)=>{//for /orange route
//     res.send("So,you contacted orange path");

// })

// app.get("/*nopath" , (req, res)=>{// /*... for no existing path entered by user route and always place it at the end
//     res.send("There's no such path");

// })

// app.post("/" , (req, res)=>{
//     res.send("you sent a post to root path");

// })

//path parameters--params
app.get("/:id/:username" , (req, res)=>{
    console.log(req.params);
    let {id , username} = req.params;
    console.log(`this account belongs to @${username}`);
    // res.send(`this account belongs to @${username}`);
    let htmlStr = `<h1>Welcome to the page of @${username} </h1>`;
    res.send(htmlStr);
});

app.get("/search" , (req,res)=>{
    // console.log(req.query);
    let {q , color} = req.query;
    if(!q){
        res.send("<h6>nothing searched</h6>");

    }
    res.send(`<h4>search results for query:${q}&${color}</h4>`);
    console.log("response sent");
})
