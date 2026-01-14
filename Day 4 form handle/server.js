const express = require('express');
const ejs = require('ejs');
const morgan = require('morgan');
//create server
const app = express();

//to use view folder
app.set('view engine','ejs');


//to view json file (ye buildin middleware hai)
app.use(express.json());
app.use(express.urlencoded({extended:true}));

//to use public folder
app.use(express.static('public'));


//morgan use
app.use(morgan('dev'));

//home page
app.get('/',(req,res)=>{
    res.send("Home Page")
})

//to render form
//(req,res,next)=>{} this is a user defined middleware which runs before a route
app.get('/register',(req,res,next)=>{

    console.log('fill the form carefully')
    //next is required to call the current route
    next();//calling next method
},(req,res)=>{
    res.render('index');
})


//to get form data
app.post('/register',(req,res)=>{
    res.send("Form filled successfully");
    console.log(req.body)
})

//start server
app.listen('3000',()=>{
    console.log("Server is running");
})