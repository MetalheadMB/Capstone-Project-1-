import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));

app.use(bodyParser.urlencoded({extended : true}));

let posts = [];

app.get("/", (req,res) => { 
 const reverseposts = [...posts].reverse();
 res.render("index.ejs" , {posts : reverseposts});
});

app.post("/post", (req,res) => {
 const content = req.body.content;
 posts.push(content);
 res.redirect ("/");
});

app.get("/edit/:id" ,(req,res) =>{
 const id = req.params.id;
 const post = posts[id];
 res.render("edit.ejs" , {post,id});
});

app.post("/edit/:id" ,(req,res) =>{
 const content = req.body.content;
 const id = req.params.id;
 posts[id] = content;
 res.redirect("/");
});

app.post("/delete/:id" ,(req,res) =>{
 const id = req.params.id;
 posts.splice(id,1);
 res.redirect("/");
});

app.listen(port , () => {
 console.log(`listening on port ${port}`);
});








