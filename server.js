const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON data and serve web pages
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// MongoDB Connection
const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/college_portal_db';

mongoose.connect(mongoURI)
  .then(() => console.log('✅ Connected to MongoDB College Database!'))
  .catch((err) => console.log('❌ MongoDB Connection Error:', err));

// Define Student Schema & Model
const studentSchema = new mongoose.Schema({
  name: String,
  rollNo: String,
  department: String
});

const Student = mongoose.model('Student', studentSchema);

// Serve Main Page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// API Route: Get all students from MongoDB
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// API Route: Add a new student to MongoDB
app.post('/api/students', async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.status(201).json({ message: 'Student registered successfully!' });
  } catch (err) {
    res.status(400).json({ error: 'Failed to add student' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 College Portal live at http://localhost:${PORT}`);
});