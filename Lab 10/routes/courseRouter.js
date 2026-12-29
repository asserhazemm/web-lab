const express = require('express');
const Course = require('../models/Course');
const router = express.Router();

// CREATE: POST /courses
router.post('/', async (req, res) => {
  const course = await Course.create(req.body);
  res.status(201).json(course);
});

// READ ALL: GET /courses
router.get('/', async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

// READ ONE: GET /courses/:id
router.get('/:id', async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json(course);
});

// UPDATE: PUT /courses/:id
router.put('/:id', async (req, res) => {
  const course = await Course.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { returnDocument: 'after', runValidators: true }
  );
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json(course);
});

// DELETE: DELETE /courses/:id
router.delete('/:id', async (req, res) => {
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json({ message: 'Course deleted', course });
});

module.exports = router;
