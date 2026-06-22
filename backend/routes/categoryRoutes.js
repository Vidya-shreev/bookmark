const express = require('express');
const router = express.Router();
const Category = require('../models/Category');

// Add Category
router.post('/', async (req, res) => {
  const { name, userId } = req.body;

  const category = new Category({ name, userId });
  await category.save();

  res.send(category);
});

// Get Categories
router.get('/:userId', async (req, res) => {
  const data = await Category.find({ userId: req.params.userId });
  res.send(data);
});

module.exports = router;