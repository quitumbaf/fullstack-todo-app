const express = require("express");
const ProjectController = require("../controllers/project.controllers");
const AuthMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

const projectController = new ProjectController();
const authMiddleware = new AuthMiddleware();

router.use(authMiddleware.authenticate.bind(authMiddleware));

router.post("/", projectController.createProject.bind(projectController));
router.get("/", projectController.getProjectsByUserId.bind(projectController));
router.get("/:project_id", projectController.getProjectByUserIdAndProjectId.bind(projectController));
router.put("/:project_id", projectController.updateProject.bind(projectController));

module.exports = router;
