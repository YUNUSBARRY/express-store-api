require("dotenv").config({});

const connectDB = require("./database/connect");

const Product = require("./models/products");
const products = require("./products.json");
const mongoose = require("mongoose");

const start = async () => {
  try {
    await connectDB(process.env.DB_URI);
    await Product.deleteMany();
    await Product.create(products);
    console.log("Success");
  } catch (error) {
    console.log(error);
  } finally {
    await mongoose.connection.close();
  }
};

start();