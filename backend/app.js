
const express = require("express")
const cors = require("cors")
const path = require("path")
const mongoose = require("mongoose")
const cookieParser = require("cookie-parser")
require("dotenv").config()
const connectDB = require('./config/connectDB')


connectDB()
const app = express()
  

// middlewares
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use('/upload', express.static(path.join(__dirname, 'uploads')))



const allowedOrigin = ["http://localhost:5173"]
app.use(cors({
    origin: allowedOrigin,
    credentials: true
}));
app.use(cookieParser())


// api and routes
const UserRoutes = require('./routes/user.router.js')
const HotelRoutes = require('./routes/hotel.router.js')
const RoomRoutes = require('./routes/room.router.js')

app.use('/api/user', UserRoutes)
app.use('/api/hotel', HotelRoutes)
app.use('/api/room', RoomRoutes)

app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});
//server code
const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=>{
    console.log(`Server is live on port ${PORT}`)
})