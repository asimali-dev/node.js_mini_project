const express = require("express");
const app = express();
const fs = require('fs');

// parsers
app.use(express.json());
app.use(express.urlencoded({extended:true}));

//ye use hota h bar bar index.ejs na likhna pary
app.set('view engine', 'ejs')

// in lines ka matlab ha sari static files like style ya images wo public folder k ander pari hain
const path = require("path")
app.use(express.static(path.join(__dirname,'public')))

// routes
app.get("/", (req, res)=>{
    fs.readdir("./files",(err, files)=>{
        res.render("index", {files: files});
    })
});

app.get("/files/:filename", (req, res)=>{
    fs.readFile(`./files/${req.params.filename}`, "utf-8", (err, filedata)=>{
        res.render("show", {filename: req.params.filename , filedata: filedata})
        console.log(filedata)
    })
})

app.post("/create",(req, res)=>{
    fs.writeFile(`./files/${req.body.title.split(" ").join("")}.txt`,req.body.detail,(err)=>{
        res.redirect('/')
    });
})







// =================================================
// important kaam dynamic routing  dynamic routing ka matlab hota ha wo route jo bar bar chnage hona ha like /profile/asim /profile/ahmad /profile/ali  iss ma dekho profile to same ha but uss k baad name change ho ry ye hota ha dynamic routing 
// jiss route ko ap ny dynamic bnana ha to / k baad coln : lagan iss ma /profile/: a jay ga uss k baad var name yhn py names hoga jo bhi name like asim ali ahmad wo iss name var ma a jay ga
// simple route
// app.get("/profile", (req, res)=>{   
//     // res.send("profile chal rai ha")

// })
// ==================================================

// dynamic route
app.get("/profile/:username",(req,res)=>{
    res.send(req.params.username) // jo val username ma ai h uss ko print kro
})



app.listen(3000)
