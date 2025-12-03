const Hotels = require('../models/hotels')


const registerHotel = async (req, res) => {
    const { id } = req.user;

    try {
        
        const {hotelName, hotelAddress, rating, price, amenities} = req.body;
        const image = req.file.filename;

        if(
            !hotelName ||
            !hotelAddress ||
            !price ||
            !rating ||
            !amenities ||

            !image 
             
        ) return res.status(201).json({message:"All fields are required", success:false})

        

        const hotel = await Hotels.create({
            hotelName,
            hotelAddress,
            price,
            rating,
            amenities,
            image,
            owner: id
        })

        res.status(200).json({message:"Hotel registered successfully", success:true})

    } catch (error) {
        res.status(201).json({message:"Server problem to connectivity", error})
    }
}


const getOwnerHotel = async (req, res) => {
    const { id } = req.user;
    try {
        
        const hotel = await Hotels.find({owner:id}).populate("owner", "name email")
        if(!hotel) return res.status(201).json({message:"hotel is not registered", success:false})

        res.status(200).json({hotel, success:true})
    } catch (error) {
         res.status(500).json(error)
    }
}

const getAllHotel = async (req, res) => {
    try {
        
        const hotel = await Hotels.find()
        if(!hotel) return res.status(201).json({message:"hotel is not registered", success:false})

        res.status(200).json({hotel, success:true})
    } catch (error) {
        res.status(201).json({message:"Server problem to connectivity", error})
    }
}

const deleteHotel = async(req, res)=>{
    try {
        const {hotelId} = req.params
        const hotel = await Hotels.findByIdAndDelete(hotelId);
        if(!hotel) return res.status(201).json({message:"hotel is not registered", success:false})

        res.status(200).json({message:"Hotel deleted successfully", success:true})
    } catch (error) {
        res.status(201).json({message:"Server problem to connectivity", error})
    }
}


module.exports = {registerHotel, getAllHotel, getOwnerHotel, deleteHotel}