const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middlewares
app.use(cors({
    origin: ["http://localhost:5173","https://job-portal-7tm09m5r9-yanagundi-maheshs-projects.vercel.app"],
    credentials: true
}));

app.use(express.json());

// Database connection
connectDB();

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/jobs", require("./routes/jobRoutes"));

// Test API
app.get("/", (req, res) => {
    res.send("Job Portal Backend is running");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});