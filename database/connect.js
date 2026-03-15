const mongoose = require("mongoose");

const connectDB = async (url) => {
  return mongoose.connect(url)
    .then(() => console.log("connected to mongoDB"))
    .catch((error) => console.log("Failed to connect to mongoDB"));
};

module.exports = connectDB;