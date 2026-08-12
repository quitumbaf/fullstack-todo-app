const TaskService = require("../services/task.services");

class TaskController {
  constructor() {
    this.taskService = new TaskService();
  }

  async createTask(req, res) {
    try {
      const userId = req.userId;
      const taskData = req.body;
      const project_id = req.params.project_id;
      
      const newTask = await this.taskService.createTask({...taskData, user_id: userId, project_id: project_id});
      res.status(201).json(newTask);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getTasksByProjectId(req, res) {
    try {
      const { project_id } = req.params;
      const userId = req.userId;
      const tasks = await this.taskService.getTasksByProjectIdAndUserId(project_id, userId);
      res.status(200).json(tasks);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getTaskById(req, res) {
    try {
      const { task_id, project_id } = req.params;
      const userId = req.userId;
      const task = await this.taskService.getTaskByIdAndProjectIdAndUserId(task_id, project_id, userId);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.status(200).json(task);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async updateTaskStatus(req, res) {
    try {
      const { task_id } = req.params;
      const { status } = req.body;
      const project_id = req.params.project_id;
      const userId = req.userId;
      const updatedTask = await this.taskService.updateTaskStatusAndProjectIdAndUserId(task_id, project_id, userId, status);
      if (!updatedTask) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.status(200).json(updatedTask);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async updateTask(req, res) {
    try {
      const { task_id, project_id } = req.params;
      const taskData = req.body;
      const userId = req.userId;
      const updatedTask = await this.taskService.updateTaskByIdAndProjectIdAndUserId(task_id, project_id, userId, taskData);
      if (!updatedTask) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.status(200).json(updatedTask);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = TaskController;