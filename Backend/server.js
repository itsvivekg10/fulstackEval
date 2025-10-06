const express = require("express");
const connectToDb = require("./configs/mongoose.configs");
const userRouter = require("./routes/userRoutes");
const cors = require("cors"); // Import CORS
const router = require("./routes/Boards");

const app = express();
connectToDb();

// Enable CORS
app.use(cors({
  origin: "http://localhost:5173", // React app URL
  methods: ["GET", "POST", "PUT", "DELETE"], // Allowed HTTP methods
  credentials: true, // If you want to send cookies
}));

app.use(express.json());
app.use("/userApi", userRouter);
app.use("/boardApi",router)
app.listen(3000, () => {
  console.log("Server started on port 3000");
});
