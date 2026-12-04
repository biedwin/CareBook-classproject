import  { Router} from "express";
import { register, login, forgotPassword, resetPassword, getMe } from "../controllers/authController.js";
import rateLimit from "express-rate-limit";
import { protect } from "../middleware/authenticate.js"

const router = Router();

 // limit:50 allows at most 50 requests per IP address durng each 15- minute window
 // Once the limit is reached, additional requests are rejected by the server.
 // WindowMs: 15 * 60 * 1000, defines a 15-minute tracking window. This value is calculated in milliseconds
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 50,
    skip: () => process.env.NODE_ENV === "test",
});

// specify the authentication and authorization routes
router.post("/register", limiter, register);
router.post("/login", limiter, login);
router.get("/me", protect, getMe);
router.post("/forgot-password", limiter, forgotPassword);
router.post("/reset-password", limiter, resetPassword);
router.post("/reset-password/:token", limiter, resetPassword);


export default router;