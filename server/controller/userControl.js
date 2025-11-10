const UserFile = require('../model/fileUpload');
const {UserModel} = require('../model/userSchema')
const Otp = require('../model/OtpSchema')
const nodemailer = require('nodemailer');
const express = require('express');
const app = express()
const transporter = require('../config/nodemailer')

const getDate = async (req, res) => {
  try {
    console.log("they are not reaching here");
    const port = process.env.PORT || 5000;
    const userid = req.userid;
    console.log("the user id " + userid);
console.log(UserModel)
    const user = await UserModel.findById(userid);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const { name, email, avatar, isAccountVerified, image_url, subjects } = user;
    const cleanAvatar = avatar.replace("uploads\\", "").replace("uploads/", "");
    console.log("the user data" + user)
    console.log("the user avatar" + avatar)
    console.log("the clean avatar" + cleanAvatar)
    console.log("the image url" + image_url)
    return res.json({
      success: true,
      userData: {
        name,
        email,
subjects,
        isAccountVerified,
        image_url,
        imaged_url: `http://localhost:${port}/uploads/${cleanAvatar}`, // ✅ clean URL
        avatar, // ✅ keep original filename if you want
      },
      userid,

    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};


const storeFile = async (req, res, next) => {
  const userid = req.userid;

  console.log("the user id" + userid)
  const { name, classes, week, term } = req.body;
  const file = req.file.path
  if (!name || !classes || !week || !term) {
    return res.json({
      success: false,
      message:
        'missing details please provide all the necessary information for us',
    });

  }
  try {
    const existingUser = await UserFile.findOne({ file });
    if (existingUser) {
      console.log('>>>File already exist', existingUser, existingUser?.fle);
      return res.json({ success: false, message: 'this file is already stored in the database' });
    }


    console.log('>>> Did it continue?');
    console.log("the user id for this line is" + userid)
    let upload = new UserFile({
      userId: userid,
      name, classes, week, file, term
    })
    await upload.save().then((response) => {
      res.json({
        success: true,
        message: "File added successfully"
      })
    })

  }
  catch (error) {
    console.log(">>>ln43 could not upload the file, please try again later" + error)
  }
}
const searchData = async (req, res, next) => {
  const query = {}
  query.userId = req.userid
  if (req.query.week) {
    query.week = req.query.week
  }
  if (req.query.term) {
    query.term = req.query.term
  }
  if (req.query.name) {
    query.name = { $regex: req.query.name, $options: "i" }
  }
  try {
    const file = await UserFile.findOne(query).lean();
    if (!file) return res.json({ success: false, message: "File not found" });
    return res.json({ success: true, data: file });

  } catch (error) {
    console.log("could not fetch the user data" + error
    )
  }
}

const sendOtp = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.json({ success: false, message: "Email is required" });
  }

  // Generate OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  // Set expiry (5 minutes)
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

  // Save OTP in DB (overwrite if exists)
  await Otp.findOneAndUpdate(
    { email },
    { otp, expiresAt },
    { upsert: true, new: true }
  );

  // Send OTP via email
  await transporter.sendMail({
    from: ' Admin <joshuaoluadebusola@gmail.com>',
    to: email,
    subject: "Teacher Registration OTP",
    text: `Your OTP is: ${otp}. It will expire in 5 minutes.`,
  });

  return res.json({
    success: true, message: "OTP sent to your email",
  });
}

const teacherId = async (req, res) => {
  const { subjects } = req.body;
const id =  req.params.id;
console.log(subjects)
  try {
    const teacher = await UserModel.findById(id);
    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }
  teacher.subjects = subjects; // add new subject
  await teacher.save();


    res.json({ success: true, teacher });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
const allTeachers = async (req, res) => {
  try {
    
    const teachers = await UserModel.find({});
    res.json({teachers});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getDate, storeFile, searchData, sendOtp, allTeachers, teacherId };