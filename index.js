const express = require("express");
const dotenv = require("dotenv");
const UserAuthRoute = require("./routes/UserAuthRoute");
const connectDB = require("./config/database");
const cookieParser = require("cookie-parser");

dotenv.config();

const app = express();
app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

app.get("/", (req, res) => {
  res.status(200).json({ message: "Server running" });
});

app.use("/api/auth", UserAuthRoute);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
