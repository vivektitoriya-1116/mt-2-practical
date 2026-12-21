const express = require('express');
const mongoose = require('mongoose');
const Student = require('./models/Student');
const studentRoutes = require('./routes/students');
const errorHandler = require('./middleware/errorHandler');

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentdb';

const app = express();
app.use(express.json());
app.use('/students', studentRoutes);
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use(errorHandler);

async function start() {
  await mongoose.connect(MONGO_URI);
  await Student.init(); // make sure the unique index on rollNo exists
  console.log('Connected to MongoDB');

  app.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Could not start the server:', err.message);
  process.exit(1);
});
