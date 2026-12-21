const express = require('express');
const Student = require('../models/Student');

const router = express.Router();
const FIELDS = ['name', 'rollNo', 'course', 'marks'];

// Keep only the fields a client is allowed to set
function pickFields(body = {}) {
  const data = {};
  for (const field of FIELDS) {
    if (body[field] !== undefined) data[field] = body[field];
  }
  return data;
}

function notFound(res) {
  return res.status(404).json({ message: 'Student not found' });
}

// 1. Add a new student
router.post('/', async (req, res) => {
  const student = await Student.create(pickFields(req.body));
  res.status(201).json(student);
});

// 2. List all students
router.get('/', async (req, res) => {
  const students = await Student.find();
  res.status(200).json(students);
});

// 3. Get one student by id
router.get('/:id', async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) return notFound(res);
  res.status(200).json(student);
});

// 4. Update a student (send only the fields you want to change)
router.put('/:id', async (req, res) => {
  const changes = pickFields(req.body);
  if (Object.keys(changes).length === 0) {
    return res.status(400).json({ message: 'Send at least one of: name, rollNo, course, marks' });
  }

  const student = await Student.findById(req.params.id);
  if (!student) return notFound(res);

  student.set(changes);
  await student.save(); // runs all schema validations again
  res.status(200).json(student);
});

// 5. Delete a student
router.delete('/:id', async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return notFound(res);
  res.status(200).json({ message: 'Student deleted', student });
});

module.exports = router;
