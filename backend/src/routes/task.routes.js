const express = require("express");
const TaskController = require("../controllers/task.controllers");
const AuthMiddleware = require("../middleware/auth.middleware");

const router = express.Router();
const taskController = new TaskController();
const authMiddleware = new AuthMiddleware();

// Apply authentication middleware to all task routes
router.use(authMiddleware.authenticate);

router.post("/:project_id/tasks", (req, res) => taskController.createTask(req, res));
router.get("/:project_id/tasks", (req, res) => taskController.getTasksByProjectId(req, res));
router.get("/:project_id/tasks/:task_id", (req, res) => taskController.getTaskById(req, res));
router.put("/:project_id/tasks/:task_id/status", (req, res) => taskController.updateTaskStatus(req, res));
router.put("/:project_id/tasks/:task_id", (req, res) => taskController.updateTask(req, res));

module.exports = router;