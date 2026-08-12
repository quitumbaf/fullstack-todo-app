class Task {
  constructor(task_id, title, description, status, project_id, user_id, created_at, updated_at) {
    this.task_id = task_id;
    this.title = title;
    this.description = description;
    this.status = status;
    this.project_id = project_id;
    this.user_id = user_id;
    this.created_at = created_at;
    this.updated_at = updated_at;
  }
}

module.exports = Task;