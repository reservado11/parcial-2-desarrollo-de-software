const taskRepository = require('../repository/taskRepository');
const Task = require('../model/taskModel');

function getAllTasks(status) {
  let tasks = taskRepository.getAll();
  if (status === 'completed') return tasks.filter(t => t.completed);
  if (status === 'pending') return tasks.filter(t => !t.completed);
  return tasks;
}

function getOverdueTasks() {
  const now = new Date();
  return taskRepository.getAll().filter(task => !task.completed && new Date(task.dueDate) < now);
}

function createTask(title, description, dueDate) {
  const newTask = new Task(Date.now(), title, description, false, dueDate);
  taskRepository.save(newTask);
  return newTask;
}

function updateTaskStatus(id, completed) {
  const task = taskRepository.getById(id);
  if (!task) throw new Error('Tarea no encontrada');
  task.completed = completed;
  return task;
}

function deleteTask(id) {
  const deleted = taskRepository.deleteById(id);
  if (!deleted) throw new Error('Tarea no encontrada');
  return true;
}

module.exports = {
  getAllTasks,
  getOverdueTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
};
