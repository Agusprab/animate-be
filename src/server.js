require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./config/db"); 

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/api", productRoutes);

app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      message: "Database connected successfully",
      time: result.rows[0],
    });
  } catch (error) {
    console.error("DB ERROR:", error);
    res.status(500).json({ message: "Database connection failed" });
  }
});

app.get("/", (req, res) => {
  res.send("Animate Skincare API Running");
});

// Integrasi Swagger UI
require('./swagger')(app);

const PORT = process.env.PORT || 3001;



// Handler untuk unhandled promise rejection
process.on('unhandledRejection', (reason, promise) => {
  console.error('UNHANDLED REJECTION:', reason);
  process.exit(1);
});

// Cek koneksi database saat startup
const testDbConnection = async () => {
  try {
    const result = await pool.query('SELECT 1');
    console.log('Database connected:', result ? 'OK' : 'NO RESULT');
  } catch (err) {
    console.error('Database connection failed:', err);
    process.exit(1);
  }
};

testDbConnection().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});