const mongoose = require('mongoose');

// Schema: the rules every course document must follow
const courseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  instructor: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true },
  enrolledStudents: { type: Number, default: 0, min: 0 }
});

// Model: the object we use to read and write the "courses" collection
module.exports = mongoose.model('Course', courseSchema);
