const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema({
  title: String,
  url: String,
  categoryId: mongoose.Schema.Types.ObjectId,
  userId: mongoose.Schema.Types.ObjectId
});

module.exports = mongoose.model('Bookmark', bookmarkSchema);