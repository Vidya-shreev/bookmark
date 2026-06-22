const express = require('express');
const router = express.Router();
const Bookmark = require('../models/Bookmark');

// Add Bookmark
router.post('/', async (req, res) => {
  const { title, url, categoryId, userId } = req.body;

  const bookmark = new Bookmark({ title, url, categoryId, userId });
  await bookmark.save();

  res.send(bookmark);
});

// Get Bookmarks
router.get('/:userId', async (req, res) => {
  const data = await Bookmark.find({ userId: req.params.userId });
  res.send(data);
});

module.exports = router;