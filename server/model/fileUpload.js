const mongoose = require('mongoose');
const newSchema = mongoose.Schema;
const { name } = require('../controller/authControl')

const schemaData = new newSchema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, unique: true },
  week: { type: String, required: true },
  classes: { type: String, required: true },
  term: { type: String, required: true },
  file: { type: String }
});
const UserUpload = mongoose.model(`Upload`, schemaData);
module.exports = UserUpload;