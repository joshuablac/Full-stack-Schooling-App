const mongoose = require('mongoose');
 const connectDB = async () => {
  await mongoose
    .connect(`${process.env.MONGO_DB}`)
    .then(() => {
      console.log(`MongoDB connected successfully`);
    }).catch((err)=>{
      console.log('mongodb error is'+ err)
    });
};

module.exports = connectDB;
