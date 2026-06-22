const express = require("express");
const app = express();
const axios = require("axios");
const mongoose = require("mongoose");
const port = 3030;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
mongoose
  .connect("mongodb://localhost:27017/externalApiDb")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

userSchema = new mongoose.Schema(
  {
    userId: Number,
    id: Number,
    title: String,
    completed: Boolean,
  },
  { timestamps: true },
);
User = mongoose.model("User", userSchema);

app.get("/external-api/:id", async (req, res) => {
  try {
    let ID = req.params.id;
    const response = await axios.get(
      `https://jsonplaceholder.typicode.com/todos/${ID}`,
    );

    const { userId, id, title, completed } = response.data;

    const newUser = await User.create(response.data);

    res.status(201).json(newUser);
  } catch (error) {
    console.error("Error fetching external API:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});
