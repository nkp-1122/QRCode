
const express = require("express");
const QrCode = require("qrcode");
const Path = require("path");
const app=express();

app.set("view engine",'ejs');
app.set("views ",Path.join(__dirname,"views"));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(Path.join(__dirname,"public")));

app.get('/qrcode',(req,res)=>{
  res.render('Form.ejs');
})
app.post('/qrcode',(req,res)=>{
    const url = req.body.url;
    QrCode.toDataURL(url,(err,QRUrl)=>{
        if(err)res.send("Something went worng");
        res.render('qr.ejs',{QRUrl});
    })
})

app.listen(5000,()=>{
    console.log('Server is listening on port 5000');
}) 