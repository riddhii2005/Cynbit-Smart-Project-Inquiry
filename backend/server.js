const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Schema
const inquirySchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
    projectType: String,
    projectDetail: String,
    budget: String,
    timeline: String,
    requirements: String
}, { timestamps: true });

const Inquiry = mongoose.model("Inquiry", inquirySchema);

// Home Route
app.get("/", (req, res) => {
    res.send("CYNBIT Backend is Running!");
});

// Submit Inquiry
app.post("/api/inquiries", async (req, res) => {
    try {
        const inquiry = new Inquiry(req.body);
        await inquiry.save();

        res.status(201).json({
            success: true,
            message: "Inquiry submitted successfully!",
            data: inquiry
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get All Inquiries
app.get("/api/inquiries", async (req, res) => {
    try {
        const inquiries = await Inquiry.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: inquiries
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Delete Inquiry
app.delete("/api/inquiries/:id", async (req, res) => {
    try {
        await Inquiry.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Inquiry deleted successfully!"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });