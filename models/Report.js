// Mongoose model for Lost & Found reports
const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  itemName: { type: String, required: true },
  status: { type: String, required: true }, // "Lost" or "Found"
  location: { type: String, required: true },
  date: { type: String, required: true },
  description: { type: String, required: true }
});

module.exports = mongoose.model('Report', reportSchema);