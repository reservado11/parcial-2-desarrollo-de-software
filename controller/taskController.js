const express = require('express');
const router = express.Router();
const taskService = require('../service/taskService');
const TaskDTO = require('../dto/taskDTO');

// GET /tasks → lista o filtra
router.get('/', (req, res) => {
  const { status } = req.query;
  let tasks = taskService.getAllTasks(status);
  const taskDTOs = tasks.map(task => new TaskDTO(task));
  res.json(taskDTOs);
});

// GET /tasks/overdue → vencidas
router.get('/overdue', (req, res) => {
  const overdueTasks = taskService.getOverdueTasks();
  const taskDTOs = overdueTasks.map(task => new TaskDTO(task));
  res.json(taskDTOs);
});

// POST /tasks → crear
router.post('/', (req, res) => {
  const { title, description, dueDate } = req.body;
  const newTask = taskService.createTask(title, description, dueDate);
  const taskDTO = new TaskDTO(newTask);
  res.status(201).json(taskDTO);
});

// PATCH /tasks/:id/status → actualizar estado
router.patch('/:id/status', (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  try {
    const updated = taskService.updateTaskStatus(parseInt(id), completed);
    const taskDTO = new TaskDTO(updated);
    res.json(taskDTO);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

// DELETE /tasks/:id → eliminar
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  try {
    taskService.deleteTask(parseInt(id));
    res.json({ message: 'Tarea eliminada ✅' });
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

module.exports = router;
