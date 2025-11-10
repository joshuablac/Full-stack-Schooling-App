const express = require('express');
const router = express.Router();
const authMiddle = require ('../middleware/otpmiddle')
const upload = require('../middleware/upload')
const {getDate,storeFile, searchData,teacherId, allTeachers, sendOtp} = require('../controller/userControl')
router.get('/get-data', authMiddle, getDate);
router.post ('/store',authMiddle,upload.single('file'),storeFile)
router.post('/otp', sendOtp);
router.get('/allteachers', authMiddle, allTeachers);
router.post('/teacher/:id',teacherId);
router.get('/search', authMiddle,searchData);
module.exports = router;
