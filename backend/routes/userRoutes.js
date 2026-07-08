const express = require("express");

const router = express.Router();

const User = require("../models/User");

router.post("/add-user", async (req, res) => {

  try {

    console.log(req.body);

    const newUser = new User({

      name: req.body.name,

      email: req.body.email

    });

    const savedUser = await newUser.save();

    console.log(savedUser);

    res.status(201).json("User Added Successfully");

  }

  catch (error) {

    console.log(error);

    res.status(500).json(error.message);

  }

});

module.exports = router;