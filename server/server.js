const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/mongo');
const mongoose = require('mongoose');
const dotenv = require('dotenv').config();
const userRoutes = require('./router/userRoute');
const userRou = require('./router/userRou')
const cookieParser = require('cookie-parser');
const multer = require('multer')
const app = express();


const PORT = process.env.PORT || 5000;
app.use(cors(
  {
    origin: 'http://localhost:5173',
    credentials: true,
  }
));
app.use(cookieParser());
app.use(express.json());//this is for json data
app.use('/api/lesson', userRoutes);
app.use('/uploads', express.static("uploads"))
console.log(userRou)
app.use('/apis/lesson', userRou);
app.use(bodyParser.json());//bodyparser is used to parse the incoming request body parser means it helps to read the data sent by the client
connectDB();
app.get('/', (req, res) => {
  res.send('API is running...');
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});