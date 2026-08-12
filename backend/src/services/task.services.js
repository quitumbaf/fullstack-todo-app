const TaskRepository = require("../repositories/task.repositories");

class TaskService {
  constructor() {
    this.taskRepository = new TaskRepository();
  }

  async createTask(taskData) {
    return this.taskRepository.createTask(taskData);
  }

  async getTasksByProjectIdAndUserId(project_id, user_id) {
    return this.taskRepository.getTasksByProjectIdAndUserId(project_id, user_id);
  }

  async getTaskByIdAndProjectIdAndUserId(task_id, project_id, user_id) {
    return this.taskRepository.getTaskByIdAndProjectIdAndUserId(task_id, project_id, user_id);
  }

  async updateTaskByIdAndProjectIdAndUserId(task_id, project_id, user_id, taskData) {
    return this.taskRepository.updateTaskByIdAndProjectIdAndUserId(task_id, project_id, user_id, taskData);
  }

  async updateTaskStatusAndProjectIdAndUserId(task_id, project_id, user_id, status) {
    return this.taskRepository.updateTaskStatusAndProjectIdAndUserId(task_id, project_id, user_id, status);
  }
}

module.exports = TaskService;