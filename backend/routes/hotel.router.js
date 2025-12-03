const express = require('express');
const router = express.Router();
const isAuthenticated = require('../middlewares/isAuthenticated')
const isOwner = require('../middlewares/isOwner')
const {registerHotel, getOwnerHotel, getAllHotel, deleteHotel} = require('../controllers/hotels.controller')
const upload = require('../config/multer')

router.post('/registerHotel', upload.single('image'), isAuthenticated, isOwner, registerHotel)
router.get('/all-hotels', getAllHotel)
router.get('/owner-hotels', isAuthenticated, isOwner, getOwnerHotel)
router.delete('/delete-hotel/:hotelId', isAuthenticated, isOwner, deleteHotel)

module.exports = router;