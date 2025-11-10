const express = require('express');
const upload = require('../middleware/upload2')
const router = express.Router();
const  { register, login, logout,verifyOtp, verifyEmail,isAuthenticated } = require('../controller/authControl');
const authMiddle = require ('../middleware/otpmiddle')

router.post('/register',upload.single('avatar') ,register)
router.post('/login', login);   
router.post('/logout', logout);
router.get('/is-auth', authMiddle, isAuthenticated)


module.exports = router;
//export default router;