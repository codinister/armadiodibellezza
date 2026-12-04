import express, { json, urlencoded } from 'express'
import session from 'express-session'
import passport from 'passport'
import dotenv from 'dotenv'
import cors from 'cors'
import authRoutes from './routes/authRoutes'
import './config/passportConfig'

dotenv.config({
  path: "./config.env"
})
 
const app = express()

//Middlewares 
const corsOptions = {
  origin: "http://localhost:3001", 
  credentials: true
}
app.use(cors(corsOptions))
app.use(session({
  secret: process.env.SESSION_SECRETE || 'secret', 
  resave: false, 
  saveUninitialized: false, 
  cookie: {
    maxAge: 60000 * 60 //1 hour
  }
}))

app.use(json())
app.use(urlencoded({extended: true}))
app.use("/api/auth", authRoutes)
app.use(passport.initialize())
app.use(passport.session())


//Routes 


//Listen App
const PORT = process.env.PORT || 8000
app.listen(PORT , ()=>{
  console.log(`App is running on port ${PORT}`)
})