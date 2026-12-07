const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  itemName: String,
  status: String,
  date: String,
  location: String,
  description: String
});

module.exports = mongoose.model('Report', reportSchema);