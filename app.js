require("dotenv").config({});

const express = require("express");
const connectDB = require("./database/connect");

const productRoutes = require("./routes/products");
const { notFoundMiddleware } = require("./middleware/not-found");
const { errorHandlerMiddleware } = require("./middleware/error-handler");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/products", productRoutes);

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware)

const port = process.env.PORT || 3000;

const start = async () => {
  try {
    await connectDB(process.env.DB_URI);
    app.listen(port, () => console.log(`Server listening on port: ${port}`));
  } catch (error) {
    console.log(`Failed to connect to database: ${error}`);
  }
};

start();