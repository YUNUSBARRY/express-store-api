const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const productSchema = new Schema({
  featured: {
    type: Boolean,
    default: false,
  },
  rating: Number,
  createdAt: {
    type: Date,
    default: Date.now(),
  },
  name: {
    type: String,
    required: [true, "Name cannot be left empty"],
  },
  price: {
    type: Number,
    default: 4.5,
  },
  company: {
    type: String,
    enum: {
      values: ["ikea", "marcos", "liddy", "caressa"],
      message: "{VALUE} is not supported",
    },
  },
});

module.exports = mongoose.model('Product', productSchema)