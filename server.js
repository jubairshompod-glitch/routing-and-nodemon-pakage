 
 //প্রথমে http module require করব
const http =require("http");
// পোর্টের জন্য একটা ভেরিএবল ক্রিয়েট করব
const port =3000;
// আমার হোস্ট এর আপপি নাম্বার দিবো 
const host = "127.0.0.1";


//সাভার্র ক্রিয়েট করব

const myServer = http.createServer((req, res)=>{
     res.end("me and  my  my my server ")
     console.log(req.url);
});

// সার্ভার এখন রান করব 

myServer.listen(port,host,()=>{
    console.log(`I am running my first Server at http://${host}:${port}`);
})

//nodemon pakage  ইনস্টল করার জন্য প্রথমে npm inisialize করব

// টারমিনাল কোড : npm init -y
//তারপর নোডেমন প্যাকেজ ইন্সটল করার জন্য npm install nodemon 
// তারপর প্যাকেজ জেসন ফাইলে গিয়ে  script> start এর ওখানে node এর জায়গায় nodemon হবে
//নোডেমন ব্যবহার করার কারন হলো আমরা যখন সার্ভার রান করি তখন আমাদের যদি কোনো ইডিট করা লাগে তাহলে আবার কন্টোল + সি দিয়ে সার্ভার ওফ করতে হয় । তখন আর করা
//লাগবে না ‍ ইডিট করে save করলেই আবার রান হবে সারভার এবং টার্মিনালে node start দিতে হয় 
