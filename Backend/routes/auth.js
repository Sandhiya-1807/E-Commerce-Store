const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

router.post('/register',async (req,res) => {
    const{name,email,password}=req.body;


const existing = await User.findOne({email});
if (existing){
    return res.json({message: 'Email already registered!'});
}

const hashed = await bcrypt.hash(password, 10);

const user = new User({name, email, password : hashed});
await user.save();

return res.json({message: 'Regitered successfully!!'});

});


router.post('/login',async (req, res)=>{
    const {email, password} = req.body;


const user = await User.findOne({email});
if(!user){
    return res.json({message: 'User not found!!'});
}

const match = await bcrypt.compare(password, user.password)
if(!match){
    return res.json({message: 'Wrong Password !!'});
}

 const token = jwt.sign({ id: user._id }, 'secretkey', { expiresIn: '1d' });

 res.json({ 
  message: 'Login successful!', 
  token,
  userId: user._id  // ← add this
});
});




module.exports = router;


