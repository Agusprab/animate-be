const express = require("express");
const router = express.Router();
const { getProducts, calculatePrice } = require("../controllers/productController");

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get all products
 *     tags: [Product]
 *     responses:
 *       200:
 *         description: List of products
 */
router.get("/products", getProducts);

/**
 * @swagger
 * /calculate-price:
 *   post:
 *     summary: Calculate product price
 *     tags: [Product]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               basePrice:
 *                 type: number
 *               discountPercent:
 *                 type: number
 *               membershipTier:
 *                 type: string
 *     responses:
 *       200:
 *         description: Price calculation result
 */
router.post("/calculate-price", calculatePrice);

module.exports = router;