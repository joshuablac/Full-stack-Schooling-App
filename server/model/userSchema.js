const mongoose = require('mongoose');
const newSchema = mongoose.Schema;

const schemaData = new newSchema({
  name: { type: String, required: true },
avatar: { type: String, required: false },
  password: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, required: true },
  maritalStatus: { type: String, required: true },
  qualification: { type: String, required: true },
  subjects: {
    type: [String]
  },
  otp: { type: String, required: false },
  isVerified: { type: Boolean, default: false },
});
const AdminSchema = new newSchema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  age: { type: Number, required: true },
  maritalStatus: { type: String, required: true },
  otp: { type: String, required: false },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ["super-admin", "admin"],
    default: "admin"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const AdminModel = mongoose.model('Admin', AdminSchema);
const UserModel = mongoose.model('userSchema', schemaData);
module.exports = { UserModel, AdminModel };

