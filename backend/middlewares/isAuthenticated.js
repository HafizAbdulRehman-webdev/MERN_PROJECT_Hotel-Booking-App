const jwt = require('jsonwebtoken')
require('dotenv').config();

const isAuthenticated = async (req, res, next) => {
    try {
        const { token } = req.cookies;
        if(!token) return res.status(401).json({message:"Unautherized User", success:false})

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded;
        next();  
    } catch (error) {
        return res.status(200).json({message:"Unautherized User", success:false})
    }
}

module.exports = isAuthenticated