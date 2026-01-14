const http = require('http');

const app = http.createServer((req,res)=>{
    res.end("HELLO");
})

const port = 3000;

app.listen(port,()=>{
    console.log("Server is running");
})  