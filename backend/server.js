const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Brand = require("./model/brand_logos");
require("dotenv").config();
const port = 5000;
const cors = require("cors");
app.use(cors({ origin: "http://localhost:5173" }));
// Connect to MongoDB

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error);
    });

// API to get all bike brands
app.get("/api/brands", async (req, res) => {
    try {
        const allBrands = await Brand.find();
        res.json(allBrands);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Start Express server

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});