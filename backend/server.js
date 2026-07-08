const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const dotenv = require("dotenv");

const userRoutes = require("./routes/userRoutes");

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/users", userRoutes);

mongoose.connect(process.env.MONGO_URL)

.then(() => {

  console.log("MongoDB Connected");

})

.catch((error) => {

  console.log("MongoDB Error");

  console.log(error);

});

app.get("/", (req, res) => {

  res.send("Server Running");

});

app.listen(process.env.PORT, () => {

  console.log(`Server Started on Port ${process.env.PORT}`);

});