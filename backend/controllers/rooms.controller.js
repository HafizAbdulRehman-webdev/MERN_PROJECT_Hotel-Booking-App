const Rooms = require('../models/rooms')


const registerRoom = async (req, res) => {
try {
        
       let { roomType, hotel, description, pricePerNight, amenities } = req.body;

       
        if(!roomType || !description || !pricePerNight || !hotel ||!amenities){
            return res.status(400).json({message:"All fields are required", success:false})
        } 

// Ensure amenities is an array
if (typeof amenities === 'string') {
  amenities = amenities.split(',').map(a => a.trim()).filter(Boolean);
}



        const images = req.files?.map((file)=>file.filename);

    //     console.log('REQ.BODY:', req.body);
    // console.log('REQ.FILES:', req.files);

            


        const room = await Rooms.create({
            hotel,
            roomType,
            pricePerNight,
            description,
            amenities,
            images,
            isavailable:true
            
        })
        console.log(room)

        

        res.status(200).json({room, message:"Room registered successfully", success:true})

    } catch (error) {
        res.status(500).json({message:"internal server problem", error})
    }
}


const getOwnerRooms = async (req, res) => {
     console.log("REQ.USER:", req.user);
    const { id } = req.user || req.user.id || req.user._id
    try {
        
        const room = await Rooms.find().populate({
            path:"hotel",
            match: {owner: id},
            select:"hotelName hotelAddress rating price image"
        })
        if(!room) return res.status(201).json({message:"hotel is not registered", success:false})

        res.status(200).json({room, success:true,})
    } catch (error) {
         res.status(500).json(error)
    }
}

const getAllRooms = async (req, res) => {
    try {
        
        const room = await Rooms.find().populate({
            path : "hotel",
            select : "hotelName hotelAddress rating price owner",
            populate : {
                path: "owner",
                select : "name email"
            }
        })
        if(!room) return res.status(404).json({room, message:"hotel is not registered", success:false})

        res.status(200).json({room, success:true})
    } catch (error) {
        res.status(201).json({message:"Server problem to connectivity", error})
    }
}

const deleteRoom = async(req, res)=>{
    try {
        const {roomId} = req.params
        const room = await Rooms.findByIdAndDelete(roomId);
        if(!room) return res.status(201).json({message:"hotel is not registered", success:false})

        res.status(200).json({message:"Hotel deleted successfully", success:true})
    } catch (error) {
        res.status(201).json({message:"Server problem to connectivity", error})
    }
}


module.exports = {registerRoom, getAllRooms, getOwnerRooms, deleteRoom}