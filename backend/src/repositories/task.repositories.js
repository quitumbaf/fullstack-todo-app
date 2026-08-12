const pool = require("../database/connection");
const Task = require("../models/task.model");

class TaskRepository {
  SELECT_TASK_FIELDS = "task_id, title, description, status, project_id, created_at";

  async createTask(taskData) {
    const { title, description, project_id, user_id } = taskData;

    const query = "INSERT INTO tasks (title, description, status, project_id, user_id) VALUES ($1, $2, $3, $4, $5) RETURNING " + this.SELECT_TASK_FIELDS;
    const values = [title, description, 'ToDo', project_id, user_id];

    try {
      const result = await pool.query(query, values);
      return new Task(result.rows[0]);
    } catch (error) {
      throw new Error("Error creating task: " + error.message);
    }
  }

  async getTasksByProjectIdAndUserId(project_id, user_id) {
    const query = "SELECT " + this.SELECT_TASK_FIELDS + " FROM tasks WHERE project_id = $1 AND user_id = $2";
    const values = [project_id, user_id];

    try {
      const result = await pool.query(query, values);
      return result.rows.map(row => new Task(row));
    } catch (error) {
      throw new Error("Error fetching tasks by project ID: " + error.message);
    }
  }

  async getTaskByIdAndProjectIdAndUserId(task_id, project_id, user_id) {
    const query = "SELECT " + this.SELECT_TASK_FIELDS + " FROM tasks WHERE task_id = $1 AND project_id = $2 AND user_id = $3";
    const values = [task_id, project_id, user_id];

    try {
      const result = await pool.query(query, values);
      if (result.rows.length === 0) {
        return null;
      }
      return new Task(result.rows[0]);
    } catch (error) {
      throw new Error("Error fetching task by ID: " + error.message);
    }
  }

  async updateTaskStatusAndProjectIdAndUserId(task_id, project_id, user_id, status) {
    const query = "UPDATE tasks SET status = $1 WHERE task_id = $2 AND project_id = $3 AND user_id = $4 RETURNING " + this.SELECT_TASK_FIELDS;
    const values = [status, task_id, project_id, user_id];

    try {
      const result = await pool.query(query, values);
      if (result.rows.length === 0) {
        return null;
      }
      return new Task(result.rows[0]);
    } catch (error) {
      throw new Error("Error updating task status: " + error.message);
    }
  }

  async updateTaskByIdAndProjectIdAndUserId(task_id, project_id, user_id, taskData) {
    const { title, description, status } = taskData;

    const query = "UPDATE tasks SET title = $1, description = $2, status = $3 WHERE task_id = $4 AND project_id = $5 AND user_id = $6 RETURNING " + this.SELECT_TASK_FIELDS;
    const values = [title, description, status, task_id, project_id, user_id];

    try {
      const result = await pool.query(query, values);
      if (result.rows.length === 0) {
        return null;
      }
      return new Task(result.rows[0]);
    } catch (error) {
      throw new Error("Error updating task: " + error.message);
    }
  }
}

module.exports = TaskRepository;