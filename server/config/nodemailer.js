const nodemailer = require('nodemailer');
// Create a transporter object using SMTP transport
const transporter = nodemailer.createTransport({
    service: "gmail",
  auth: {
    user: "joshuaoluadebusola@gmail.com",     // your Gmail address
    pass:process.env.EMAIL_PASS
    }
});
// Verify the connection configuration
transporter.verify(function(error, success) {
    if (error) {    

        console.log(error);
    } else {
        console.log('Server is ready to take our messages');
    }
});
module.exports = transporter;