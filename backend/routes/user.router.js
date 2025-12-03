const express = require('express')
const router = express.Router();
const{UserLogin, UserLogout, SignUp, isAuth} = require('../controllers/user.controller.js')
const isAuthenticated = require('../middlewares/isAuthenticated.js')


router.post('/signup', SignUp)
router.post('/login', UserLogin)
router.get('/logout', isAuthenticated,  UserLogout)
router.get('/is-auth', isAuthenticated,  isAuth)


module.exports = router;