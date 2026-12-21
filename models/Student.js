const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'name is required'],
      trim: true,
    },
    rollNo: {
      type: String,
      required: [true, 'rollNo is required'],
      unique: true, // creates a unique index in MongoDB
      trim: true,
    },
    course: {
      type: String,
      required: [true, 'course is required'],
      trim: true,
    },
    marks: {
      type: Number,
      required: [true, 'marks is required'],
      min: [0, 'marks cannot be less than 0'],
      max: [100, 'marks cannot be more than 100'],
      cast: 'marks must be a number',
    },
  },
  { versionKey: false }
);

module.exports = mongoose.model('Student', studentSchema);
