class Task {
  constructor(id, title, description, completed = false, dueDate = null) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.completed = completed;
    this.dueDate = dueDate;
  }
}

module.exports = Task;
