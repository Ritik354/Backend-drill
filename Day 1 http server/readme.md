1. http ek build in node module hai jo HTTP server aur client banane ke liye use hota hai.
2. Is module ko use karne ke liye hume pehle ise require karna padta hai:
   ```javascript
   const http = require('http');
   ```
3. HTTP server banane ke liye hum `http.createServer()` method ka use karte hain:
   ```javascript
   const server = http.createServer((req, res) => {
       res.statusCode = 200; // HTTP status code
       res.setHeader('Content-Type', 'text/plain'); // Response header
       res.end('Hello, World!\n'); // Response body
   });
   ```
4. Server ko ek specific port par listen karne ke liye `server.listen()` method ka use karte hain:
   ```javascript
   const PORT = 3000;
   server.listen(PORT, () => {
       console.log(`Server running at http://localhost:${PORT}/`);
   });
   ```
5. Is tarah hum ek simple HTTP server bana sakte hain jo "Hello, World!" message bhejta hai jab koi request aati hai.# Node.js HTTP Module

## What is Express in Node.js 
link: https://medium.com/geekculture/what-is-express-in-node-js-f51d178056b9