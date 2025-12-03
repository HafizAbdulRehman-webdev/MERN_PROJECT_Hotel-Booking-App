const Hotel = require('../models/hotels')
const Room = require('../models/rooms')
const Booking = require('../models/bookings')


const checkAvailability = async ({room, checkInDate, checkOutDate}) => {
    try {
        const booking = await Booking.find({
            room,
            checkInDate : {$lte : checkOutDate},
            checkInDate : {$gte : checkInDate}
        })

        const isAvailable = booking.length === 0;
        return isAvailable;
    } catch (error) {
        res.status(500).json({message : "Internal server error"})
    }
}

const checkRoomAvailability = async (req, res) => {
    try {
        const {room, checkInDate, checkOutDate} = req.body;
        const isAvailable = await checkAvailability({
            room,
            checkInDate,
            checkOutDate
        })

        if(!isAvailable) return res.status(404).json({message : "Room  not Available", success:false})

        res.json({message : "Room is Available", isAvailable})
        
    } catch (error) {
        res.status(500).json({message : "Internal server error"})
    }
}

const bookRoom = async (req, res) => {
    try {
        const { id } = req.user;
        const {checkInDate, checkOutDate, persons, room, paymentMethod} = req.body;

        const isAvailable = await checkAvailability({
            room,
            checkInDate,
            checkOutDate
        })
        if(!isAvailable) return res.status(404).json({message : "Room  not Available", success:false})

        const roomData = await Room.findById(room).populate("hotel")
        let totalPrice = roomData.pricePerNight;

        const checkIn = new Date(checkInDate)
        const checkOut = new Date(checkOutDate)
        const timediff = checkOut.getTime() - checkIn.getTime()
        const nights = Math.ceil(timediff / (1000 * 3600 * 24))

        totalPrice = totalPrice * nights

        const booking = await Booking.create({
            user : id,
            room,
            hotel: roomData.hotel._id,
            checkInDate,
            checkOutDate,
            totalPrice,
            persons,
            paymentMethod : "Pay At Hotel"
        })
    } catch (error) {
        
    }
}