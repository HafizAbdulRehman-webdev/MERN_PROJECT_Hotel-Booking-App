const jwt = require('jsonwebtoken')
require('dotenv').config

const isOwner = async (req, res, next) => {
    try {
       if(req.user && req.user.role === "Owner"){
            next(); 
       }else{
         res.status(200).json({message:"Unautherized User", success:false})
       }
         
    } catch (error) {
        return res.status(200).json({message:"Unautherized User", success:false})
    }
}

module.exports = isOwner;