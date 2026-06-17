const User=require('../models/User');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');

exports.register=async(req,res)=>{
 try {
  const {name,email,password}=req.body;
  if(!name || !email || !password) {
   return res.status(400).json({message:'Name, email, and password are required'});
  }
  const exists=await User.findOne({email});
  if(exists) return res.status(400).json({message:'User exists'});
  const hash=await bcrypt.hash(password,10);
  await User.create({name,email,password:hash});
  res.json({message:'Registered'});
 } catch (err) {
  console.error('Registration error:', err);
  res.status(500).json({message: err.message || 'Registration failed'});
 }
};

exports.login=async(req,res)=>{
 try {
  const {email,password}=req.body;
  if(!email || !password) {
   return res.status(400).json({message:'Email and password are required'});
  }
  const user=await User.findOne({email});
  if(!user) return res.status(400).json({message:'Invalid credentials'});
  const ok=await bcrypt.compare(password,user.password);
  if(!ok) return res.status(400).json({message:'Invalid credentials'});
  const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'1d'});
  res.cookie('token',token,{httpOnly:true,sameSite:'lax'});
  res.json({message:'Login successful'});
 } catch (err) {
  console.error('Login error:', err);
  res.status(500).json({message: err.message || 'Login failed'});
 }
};

exports.logout=(req,res)=>{
 try {
  res.clearCookie('token');
  res.json({message:'Logged out'});
 } catch (err) {
  console.error('Logout error:', err);
  res.status(500).json({message: 'Logout failed'});
 }
};

exports.profile=async(req,res)=>{
 try {
  const user=await User.findById(req.user.id).select('-password');
  if(!user) return res.status(404).json({message:'User not found'});
  res.json({message:'Protected route',user});
 } catch (err) {
  console.error('Profile retrieval error:', err);
  res.status(500).json({message: 'Failed to retrieve profile'});
 }
};