
const express=require("express");
const fs=require("fs");
const path=require("path");
const app=express();

const ADMIN_USER="kdss";
const ADMIN_PASS="lindão";

app.use(express.json());
app.use(express.static("public"));

function loadPosts(){
 try{return JSON.parse(fs.readFileSync("posts.json","utf8"));}
 catch{return [];}
}

app.get("/api/posts",(req,res)=>res.json(loadPosts()));

app.post("/api/login",(req,res)=>{
 const {user,pass}=req.body;
 if(user===ADMIN_USER && pass===ADMIN_PASS) return res.json({ok:true});
 res.status(401).json({ok:false});
});

app.post("/api/post",(req,res)=>{
 const {user,pass,title,link}=req.body;
 if(user!==ADMIN_USER || pass!==ADMIN_PASS)
   return res.status(401).json({error:"unauthorized"});

 const posts=loadPosts();
 posts.unshift({title,link,date:new Date().toLocaleString("pt-BR")});
 fs.writeFileSync("posts.json",JSON.stringify(posts,null,2));
 res.json({ok:true});
});

app.listen(3000,()=>console.log("http://localhost:3000"));
