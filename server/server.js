const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRouters = require("./routes/authRoutes");
const protect = require("./middleware/authMiddleware");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth",authRouters);
app.use("/api/jobs",jobRoutes);
app.get('/',(req,res)=>{
    res.send("CompusConnect backend is running");
});
const PORT = process.env.PORT || 5000;
app.get("/api/profile",protect,(req,res)=>{
    res.status(200).json({
        message:"protected route accessed",
        user:req.user
    });
});
app.use(
    "/api/applications",
    applicationRoutes
);
app.listen(PORT,()=>{
    console.log(`server is running on the port ${PORT}`);
});