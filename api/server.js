import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// ✅ Import routes
import userRoute from "./routes/user.route.js";
import gigRoute from "./routes/gig.route.js";
import orderRoute from "./routes/order.route.js";
import conversationRoute from "./routes/conversation.route.js";
import messageRoute from "./routes/message.route.js";
import reviewRoute from "./routes/review.route.js";
import authRoute from "./routes/auth.route.js";

// ✅ Get directory name (for ES modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Initialize Express app
const app = express();

// ✅ Load environment variables from .env
dotenv.config();

// ✅ MongoDB Connection
mongoose.set("strictQuery", true);

const connect = async () => {
  try {
    await mongoose.connect(process.env.MONGO);
    console.log("✅ Connected to MongoDB!");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
  }
};

// ✅ Middlewares
app.use(cors({
  origin: ["http://localhost:5173", "https://fiverr-clone-tzhc.onrender.com"],
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.resolve(__dirname, "public")));

// ✅ API Routes
app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);
app.use("/api/gigs", gigRoute);
app.use("/api/orders", orderRoute);
app.use("/api/conversations", conversationRoute);
app.use("/api/messages", messageRoute);
app.use("/api/reviews", reviewRoute);

// ✅ Default route (for testing)
app.get("/", (req, res) => {
  res.send("🚀 Backend server is running successfully!");
});

// ✅ Global error handler
app.use((err, req, res, next) => {
  const errorStatus = err.status || 500;
  const errorMessage = err.message || "Something went wrong!";
  console.error("Error:", errorMessage);
  return res.status(errorStatus).send(errorMessage);
});

// ✅ Start server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  connect();
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
});
