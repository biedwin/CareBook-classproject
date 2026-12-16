import 'dotenv/config';
import express from 'express'
import { connectDB } from './config/db.js';
import authRoutes from "./routes/authRoutes.js"
import cors from "cors";
import doctorRoutes from "./routes/doctorRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import adminRoutes from "./routes/adminRoutes.js"
import paymentRoutes from "./routes/paymentRoutes.js"


// Create and configure an express application
const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));

app.use(express.json());

// this routes handle all authentication and authorization
app.use("/api/auth", authRoutes);

// This route handles all doctors endpoints
app.use("/api/doctors", doctorRoutes);

//This routes will handle all doctors appointments
app.use("/api/appointments", appointmentRoutes);

// this route will handle all admin endpoints
app.use("/api/admin", adminRoutes);

// this route will handle all payment endpoint
app.use("/api/payments", paymentRoutes);
//test home route
app.get("/", (req, res) => res.json("Hellooo"))
app.get("/users", (req, res) => res.json("Users loading..."))


// CONNECT TO THE MONGODB DATABASE
await connectDB(process.env.MONGODB_URI);
//
app.listen(PORT, () => {
    console.log(`SERVER is running on http://localhost:${PORT}`)
})