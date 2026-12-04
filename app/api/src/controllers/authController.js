import pool from '../config/dbConnect'
import bcrypt from 'bcryptjs'

export const register = async (req,res) => {

  try{
    const {username,password} = req.body
    const hashPassword = await bcrypt.hash(password, 10)

    const [result] = await pool.execute(`INSERT INTO users(username,password) VALUES(?,?)`, [username, hashPassword])

    res.status(201).json({
      message: 'User createed successfully!'
    })

  }
  catch(error){
    res.status(500).json({
      error: "Error registering user!", 
      message: error
    })
  }
};

export const login = async (req,res) => {

  console.log(`The authenticated user is ${req.user.username}`)
  res.status(200).json({
    message: "User login successfull!", 
    username: req.user.username
  })
};

export const authStatus = async (req,res) => {};

export const logout = async (req,res) => {
  if(!req.user)  res.status(401).json({message: 'Unauthorized user'})

    req.logout((err)=>{
      if(err) return res.status(400).json({message: 'User not login'})
      
      res.status(200).json({message: 'Logout successful'})
    })
};
