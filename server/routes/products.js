const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Get all products with optional filtering and sorting
router.get('/', async (req, res) => {
    try {
        let query = {};
        if (req.query.category) {
            query.category = req.query.category;
        }

        let products = Product.find(query);

        if (req.query.sort) {
            products = products.sort(req.query.sort);
        }

        const result = await products.exec();
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get single product
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
