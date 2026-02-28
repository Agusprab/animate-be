const { calculateFinalPrice } = require("../utils/priceCalculator");
const pool = require("../config/db");


let productsCache = null;
let cacheTimestamp = 0;
const CACHE_DURATION = 60 * 1000; // 1 menit

exports.getProducts = async (req, res) => {
  try {
    const now = Date.now();
    if (productsCache && (now - cacheTimestamp < CACHE_DURATION)) {
      return res.json({ source: 'cache', data: productsCache });
    }
    const result = await pool.query("SELECT * FROM products");
    productsCache = result.rows;
    cacheTimestamp = now;
    res.json({ source: 'db', data: productsCache });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.calculatePrice = (req, res) => {
  try {
    const { basePrice, discountPercent, membershipTier, bundleCount } = req.body;
    if (!basePrice) return res.status(400).json({ message: 'basePrice required' });
    const finalPrice = calculateFinalPrice({ basePrice, discountPercent, membershipTier, bundleCount });
    res.json({ finalPrice });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};