const http = require("http");
const fs = require("fs");
const port = 3000;
const hostName= "127.0.0.1";


//Creating server

const myServer = http.createServer((req, res)=>{
    console.log(req.url);

    if(req.url=== "/"){
            fs.readFile("home.html",(err, data)=>{
                res.writeHead(200,{"content-type":"text/html"});
                res.write(data);
                res.end();

            })


    }
   else if(req.url=== "/contact"){
            fs.readFile("contact.html",(err, data)=>{
                res.writeHead(200,{"content-type":"text/html"});
                res.write(data);
                res.end();

            })


    }
    else if(req.url=== "/about"){
            fs.readFile("about.html",(err, data)=>{
                res.writeHead(200,{"content-type":"text/html"});
                res.write(data);
                res.end();

            })


    }
    
});

//run server

myServer.listen(port,hostName,(err)=>{
    if(err){
        console.log(err);
    }
    else{
        console.log(`My first server running at http://${hostName}:${port}`);
    }
   
});

