const express = require('express');
const cors = require('cors');
const bcrypt= require('bcrypt');
const mongoose = require('mongoose');
const User = require('./models/User');
const Post= require('./models/Post');
const jwt=require('jsonwebtoken')
const multer= require('multer');
const fs= require('fs');

require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const uploadMiddleware=multer({dest: 'uploads/'});

// Connect to MongoDB
mongoose.connect('mongodb+srv://blog:GV2IVEAdqq99x3hk@blogcluster.hdmu8hk.mongodb.net/blogDB?retryWrites=true&w=majority&appName=BlogCluster')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    const existingUser=await User.findOne({username});
    if(existingUser){
      return res.status(400).json({error: 'Username already exists'});
    }

    //Hash the password
    const salt=await bcrypt.genSalt(10);
    const hashedPassword= await bcrypt.hash(password,salt);
    const userDoc = await User.create({ username, password: hashedPassword });
    res.json({message: 'User registered successfully', user:userDoc});
  } catch (err) {
    console.error("Registration error:", err.message);
    res.status(500).json({ error:'Registration failed' }); // send real error to frontend
  }
});



app.post('/login',async (req,res)=>{
  try{
    const {username,password} = req.body;
    const userDoc= await User.findOne({username});
    if(!userDoc){
      return res.status(400).json({error:'User not found!'})
    }
    const passOk=bcrypt.compareSync(password,userDoc.password);
    if(!passOk){
      //logged in respond with json webtoken
      return res.status(400).json({error:'Invalid password'}); 
    }
    const token=jwt.sign(
      {id:userDoc._id,username:userDoc.username},
      process.env.JWT_SECRET || "defaultSecretKey",
      {expiresIn :"7d"},
      (err,token) =>{
        if(err) throw err;
        res.json({
          message: 'Login successful',
          token,
          user:{id:userDoc._id, username:userDoc.username}
        })
      }
    )
    // res.json({message:'Login successful',user:userDoc})
    // res.json(userDoc)
  }
  catch(err){
    console.log("Login error:", err.message);
    res.status(500).json({ error: "Login failed" });
  }
})


app.post('/post', uploadMiddleware.single('file'), async (req,res)=>{
  
  const {originalname,path}= req.file;
  const parts=originalname.split('.');
  const ext=parts[parts.length -1];
  const newPath=path+'.'+ext

  fs.renameSync(path,newPath);

  const {title,summary,content} = req.body;

  const postDoc=await Post.create({title,summary,content,cover: newPath});
  res.json({message: 'Post created successfully',postDoc});


})

app.listen(4000, () => console.log("Server running on port 4000"));







