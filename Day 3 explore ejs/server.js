const express = require('express')
const morgan = require('morgan');
const ejs = require('ejs');
const app = express();

app.use(morgan('dev'));

app.set('view engine','ejs');


//html home page render
app.get('/', (req,res) => {
  res.render('home');
}); 

app.get("/login", (req,res) => {
  res.send("login");
});

app.get("/register", (req, res) => {
  res.send("register");
});

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Server is running at ${PORT}`);
});
