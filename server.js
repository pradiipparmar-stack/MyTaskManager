const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const PORT = process.env.port;

// Middleware
app.use(cors());  // Allow cross-origin requests
app.use(bodyParser.json());  // Parse incoming JSON requests

// Connect to MongoDB (change to MongoDB Atlas URL if using remote DB)
mongoose.connect(process.env.mongodb_url, {
  // Remove deprecated options (no longer needed with the latest MongoDB driver)
  // useNewUrlParser: true, // No longer needed
  // useUnifiedTopology: true, // No longer needed
})
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.log('Failed to connect to MongoDB:', err));

// Task model schema
const Task = mongoose.model('Task', new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
}));

// Routes
// GET: Retrieve all tasks

app.get('/', async (req, res) => {
 res.send("hello World")
});

app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);  // Return tasks as a JSON response
  } catch (err) {
    res.status(500).json({ message: 'Error fetching tasks', error: err });
  }
});

// POST: Create a new task
app.post('/api/tasks', async (req, res) => {
  const { title, description } = req.body;
  try {
    const newTask = new Task({ title, description });
    await newTask.save();  // Save the new task to the database
    res.json(newTask);  // Return the newly created task as a JSON response
  } catch (err) {
    res.status(500).json({ message: 'Error creating task', error: err });
  }
});

// DELETE: Delete a task by ID
app.delete('/api/tasks/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await Task.findByIdAndDelete(id);  // Delete task by ID
    res.json({ message: 'Task deleted' });  // Return success message
  } catch (err) {
    res.status(500).json({ message: 'Error deleting task', error: err });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
