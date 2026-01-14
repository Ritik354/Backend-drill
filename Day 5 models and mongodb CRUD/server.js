const userModel = require('./models/users')
const dbConnection = require('./config/db')
const express = require('express');

const app = express();

app.set('view engine','ejs');//html render
app.use(express.static('public'))//public folder attach
//to read req.body
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get('/',(req,res)=>{
    res.render('form')
});
//CRUD Operation
//create operation
app.post('/register',async (req,res)=>{
    console.log(req.body);

    const {username,email,password} = req.body;//destructing data
    //creating new data
    await userModel.create({
        username: username,
        email: email,
        password: password
    })
    res.send("Form submitted successfully")
})
//read operation
app.get('/view-users',(req,res)=>{
    userModel.find().then((user)=>{
        res.send(user);
    })
})
//update
app.get('/update-user',(req,res)=>{
    userModel.findOneAndUpdate({username:'a'},{email:"d@d.com"}).then(()=>{
        res.send("User updated")
    })
})
//delete
app.get('/delete-user',async (req,res)=>{
    await userModel.findOneAndDelete({username:"a"})
    res.send('User deleted successfully');
})

app.listen(3000,()=>{
    console.log("Server is running at port 3000")
})