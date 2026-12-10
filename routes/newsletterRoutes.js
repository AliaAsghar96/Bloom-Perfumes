
const express = require("express");
const router = express.Router();

const Newsletter = require("../models/Newsletter");

// Subscribe to newsletter
router.post("/", async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();

    if (!email) {
      return res.status(400).json({
        message: "Please enter your email address."
      });
    }

    const existingEmail = await Newsletter.findOne({ email });

    if (existingEmail) {
      return res.status(409).json({
        message: "This email is already subscribed!"
      });
    }

    const newSubscriber = new Newsletter({ email });

    await newSubscriber.save();

    res.status(201).json({
      message: "Thank you for subscribing to Bloom Perfumes!"
    });

  } catch (error) {
    console.log("Newsletter Error:", error.message);

    res.status(500).json({
      message: "Unable to subscribe. Please try again."
    });
  }
});

module.exports = router;
