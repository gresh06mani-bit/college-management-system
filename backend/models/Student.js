const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  branch: String,
  year: String,
  attendance: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model('Student', StudentSchema);