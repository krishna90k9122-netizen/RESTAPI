// Product routes
const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  partialUpdateProduct,
  deleteProduct
} = require('../controllers/productController');

// GET all products with filtering
router.get('/', getAllProducts);

// GET single product by ID
router.get('/:id', getProductById);

// POST new product
router.post('/', createProduct);

// PUT (full update) product
router.put('/:id', updateProduct);

// PATCH (partial update) product
router.patch('/:id', partialUpdateProduct);

// DELETE product
router.delete('/:id', deleteProduct);

module.exports = router;
