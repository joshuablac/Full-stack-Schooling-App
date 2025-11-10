const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const {UserModel, AdminModel } = require('../model/userSchema');
const Otp = require('../model/OtpSchema');
const nodemailer = require('nodemailer');
const transporter = require('../config/nodemailer')

const port = process.env.PORT || 5000;
const register = async (req, res) => {
  const { name, email, password,
    age, otp, maritalStatus, qualification, subjects
  } = req.body
   const avatar = req.file.path;
      const cleanAvatar = avatar.replace("uploads\\", "").replace("uploads/", "");
  console.log(name, email, password)
  if (!name || !password || !email || !age || !maritalStatus || !qualification || !subjects) {
    return res.json({
      success: false,
      message:
        'missing details please provide all the necessary information for us',
    });

  }
  //the admin would create an account for the teacher and send the otp to the email provided
  const otpRecord = await Otp.findOne({ email });

  if (!otpRecord) {
    return res.json({ success: false, message: "No OTP found for this email. Please request again." });
  }

  // Check expiry
  if (new Date() > otpRecord.expiresAt) {
    return res.json({ success: false, message: "OTP expired. Please request again." });
  }


  // Check OTP match
  if (otpRecord.otp !== otp) {
    return res.json({ success: false, message: "Invalid OTP. Try again."});
  }

  // Comments..
  try {
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      console.log('>>> User already exists', existingUser, existingUser?.email);
      return res.json({ success: false, message: 'User already' });
    }

    console.log('>>> Did it continue?');

    const hashedPassword = await bcrypt.hash(password, 10);

    const add = new UserModel({ name, email, password: hashedPassword, age, maritalStatus, qualification, subjects, avatar,image_url: `http://localhost:${port}/images/${cleanAvatar}`, });
    await add.save();
    console.log("the id" + add._id)
    const token = jwt.sign({ id: add._id }, process.env.JWT_SECRET, { expiresIn: '7d' }); // what it does is getting the user unique id from mongodb and use it to create a 
    // unique token which would be stored in cookie for extra security while user data is stored on the server and takes the secret which is stored in .env and also u can verify it .
    console.log(token)
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    console.log(">>>" + process.env.SENDER_EMAIL, email)
    const mailOption = {
      from: process.env.SENDER_EMAIL,
      to: email,
      subject: 'Welcome to MERN AUTH APP',

      text: `Welcome to Joshua website. Your account has been created with email id:${email}`
    }
    transporter.sendMail(mailOption, (error, info) => {
      if (error) {
        console.log("Error occurred while sending mail", error);
      } else {
        console.log("Email sent successfully", info.response);
      }
    })
    await Otp.deleteOne({ email }); // Delete OTP after successful verification 




    res.json({ success: true, message: 'Registration  successful' });

  } catch (err) {
    res.json({
      success: false,
      message: err.message,
    });
  }
};
const AdminRegister = async (req, res) => {
  const { name, email, password,
    age, otp, maritalStatus
  } = req.body
  if (!name || !password || !email || !age || !maritalStatus) {
    return res.json({
      success: false,
      message:
        'missing details please provide all the necessary information for us',
    });

  }
  //the admin would create an account for the teacher and send the otp to the email provided
  const otpRecord = await Otp.findOne({ email });

  if (!otpRecord) {
    return res.json({ success: false, message: "No OTP found for this email. Please request again." });
  }

  // Check expiry
  if (new Date() > otpRecord.expiresAt) {
    return res.json({ success: false, message: "OTP expired. Please request again." });
  }

  // Check OTP match
  if (otpRecord.otp !== otp) {
    return res.json({ success: false, message: "Invalid OTP. Try again." });
  }

  // Comments..
  try {
    const existingUser = await AdminModel.findOne({ email });
    if (existingUser) {
      console.log('>>> User already exists', existingUser, existingUser?.email);
      return res.json({ success: false, message: 'User already' });
    }

    console.log('>>> Did it continue?');

    const hashedPassword = await bcrypt.hash(password, 10);

    const add = new AdminModel({ name, email, password: hashedPassword, age, maritalStatus, qualification, subjects });
    await add.save();
    console.log("the id" + add._id)
    const token = jwt.sign({ id: add._id }, process.env.JWT_SECRET, { expiresIn: '7d' }); // what it does is getting the user unique id from mongodb and use it to create a 
    // unique token which would be stored in cookie for extra security while user data is stored on the server and takes the secret which is stored in .env and also u can verify it .
    console.log(token)
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    console.log(">>>" + process.env.SENDER_EMAIL, email)
    const mailOption = {
      from: process.env.SENDER_EMAIL,
      to: email,
      subject: 'Welcome to MERN AUTH APP',

      text: `Welcome to Joshua website. Your account has been created with email id:${email}`
    }
    transporter.sendMail(mailOption, (error, info) => {
      if (error) {
        console.log("Error occurred while sending mail", error);
      } else {
        console.log("Email sent successfully", info.response);
      }
    })
    await Otp.deleteOne({ email }); // Delete OTP after successful verification 




    res.json({ success: true, message: 'Registration  successful' });

  } catch (err) {
    res.json({
      success: false,
      message: err.message,
    });
  }
};

const login = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.json({
      success: false,
      message: 'Please provide email and password',
    });
  }
  UserModel.findOne({ email })
    .then(async (user) => {
      if (!user) {
        return res.json({ success: false, message: 'User not found' });
      }
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.json({ success: false, message: 'Invalid credentials' });
      }
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: '7d',
      }); // what it does is getting the user unique id from mongodb and use it to create a unigue token which would be stored in cookie for extra security while user data is stored on the server.

      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });
      res.json({ success: true, message: 'Login successful', user });
    })
    .catch((err) => {
      res.json({ success: false, message: err.message });
    });
};

const AdminLogin = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.json({
      success: false,
      message: 'Please provide email and password',
    });
  }
  AdminModel.findOne({ email })
    .then(async (user) => {
      if (!user) {
        return res.json({ success: false, message: 'User not found' });
      }
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.json({ success: false, message: 'Invalid credentials' });
      }
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: '7d',
      }); // what it does is getting the user unique id from mongodb and use it to create a unigue token which would be stored in cookie for extra security while user data is stored on the server.

      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });
      res.json({ success: true, message: 'Login successful', user });
    })
    .catch((err) => {
      res.json({ success: false, message: err.message });
    });
};
const logout = (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
  });
  res.json({ success: true, message: 'Logout successful' });
};
const isAuthenticated = async (req, res) => {
  try {
    return res.json({ success: true })
  }
  catch (error) {
    res.json({ success: false, message: error.message })
  }
}

module.exports = { register, login, logout, isAuthenticated ,AdminLogin, AdminRegister};
