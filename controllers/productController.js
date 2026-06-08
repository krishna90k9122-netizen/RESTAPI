// Product controller
const Product = require('../models/Product');
const { asyncHandler } = require('../middleware/errorHandler');
const logger = require('../utils/logger');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
exports.getAllProducts = asyncHandler(async (req, res) => {
  const { category, minPrice, maxPrice, isActive } = req.query;

  // Build filter object
  const filter = {};
  if (category) filter.category = category;
  if (isActive !== undefined) filter.isActive = isActive === 'true';
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = parseFloat(minPrice);
    if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
  }

  const products = await Product.find(filter).sort({ createdAt: -1 });

  logger.info(`Retrieved ${products.length} products`);

  res.status(200).json({
    status: 'success',
    count: products.length,
    data: products
  });
});

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
exports.getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    logger.warn(`Product not found with ID: ${req.params.id}`);
    return res.status(404).json({
      status: 'error',
      message: 'Product not found'
    });
  }

  logger.info(`Retrieved product: ${product._id}`);

  res.status(200).json({
    status: 'success',
    data: product
  });
});

// @desc    Create new product
// @route   POST /api/products
// @access  Public
exports.createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);

  logger.info(`Product created with ID: ${product._id}`);

  res.status(201).json({
    status: 'success',
    message: 'Product created successfully',
    data: product
  });
});

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Public
exports.updateProduct = asyncHandler(async (req, res) => {
  // Don't allow updating timestamps
  if (req.body.createdAt || req.body.updatedAt) {
    return res.status(400).json({
      status: 'error',
      message: 'Cannot modify timestamps'
    });
  }

  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true, // Return updated document
      runValidators: true // Run schema validators
    }
  );

  if (!product) {
    logger.warn(`Product not found for update with ID: ${req.params.id}`);
    return res.status(404).json({
      status: 'error',
      message: 'Product not found'
    });
  }

  logger.info(`Product updated with ID: ${product._id}`);

  res.status(200).json({
    status: 'success',
    message: 'Product updated successfully',
    data: product
  });
});

// @desc    Partial update product (PATCH)
// @route   PATCH /api/products/:id
// @access  Public
exports.partialUpdateProduct = asyncHandler(async (req, res) => {
  // Don't allow updating timestamps
  if (req.body.createdAt || req.body.updatedAt) {
    return res.status(400).json({
      status: 'error',
      message: 'Cannot modify timestamps'
    });
  }

  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true
    }
  );

  if (!product) {
    logger.warn(`Product not found for partial update with ID: ${req.params.id}`);
    return res.status(404).json({
      status: 'error',
      message: 'Product not found'
    });
  }

  logger.info(`Product partially updated with ID: ${product._id}`);

  res.status(200).json({
    status: 'success',
    message: 'Product updated successfully',
    data: product
  });
});

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Public
exports.deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    logger.warn(`Product not found for deletion with ID: ${req.params.id}`);
    return res.status(404).json({
      status: 'error',
      message: 'Product not found'
    });
  }

  logger.info(`Product deleted with ID: ${product._id}`);

  res.status(200).json({
    status: 'success',
    message: 'Product deleted successfully',
    data: product
  });
});
