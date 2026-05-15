const express = require("express");
require("dotenv").config();
const app = express();
const Product = require("./Models/product-model");
const port = process.env.PORT || 3000;
const mongoose = require(`mongoose`);
const productRoute = require("./Routes/product-route");
const authRoute = require("./Routes/authRoute");
const cookies = require("cookie-parser");
const { requireAuth } = require("./middleware/authMiddleware");

// Middleware to parse JSON bodies
app.use(express.json());
app.use(cookies());

mongoose
  .connect("mongodb://localhost:27017/TS_PRODUCT_APP")
  .then(() => {
    console.log(`connected to mongoDB`);
  })
  .catch((err) => {
    console.log(err);
  });

app.listen(port, () => {
  console.log(`server is running from ${port}`);
});

//Routes
app.use("/api", productRoute);
app.use("/api", authRoute);

app.get("/api/protected", requireAuth, (req, res) => {
  res.json({
    message: "you just accessed a protected route",
  });
});
