const mongoose = require('mongoose');
const newSchema = mongoose.Schema;

const otpSchema = new newSchema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'userSchema', required: true },
  email: {type: String, required: true},
  otp: { type: String, required: true },
  expiresAt: { type: Date, required: true },
});

const OtpModel = mongoose.model('Otp', otpSchema);
module.exports = OtpModel;