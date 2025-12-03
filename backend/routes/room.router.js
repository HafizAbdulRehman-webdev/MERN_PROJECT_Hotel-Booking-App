const express = require('express');
const router = express.Router();
const isAuthenticated = require('../middlewares/isAuthenticated')
const isOwner = require('../middlewares/isOwner')
const {registerRoom, getOwnerRooms, getAllRooms, deleteRoom} = require('../controllers/rooms.controller')
const upload = require('../config/multer')

router.post('/registerRoom', isAuthenticated, isOwner, upload.array('images'), registerRoom)
router.get('/all-rooms', getAllRooms)
router.get('/owner-rooms', isAuthenticated, isOwner, getOwnerRooms)
router.delete('/delete-room/:roomId', isAuthenticated, isOwner, deleteRoom)

module.exports = router;