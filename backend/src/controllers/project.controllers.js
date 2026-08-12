const ProjectService = require("../services/project.services");

class ProjectController {
  constructor() {
    this.projectService = new ProjectService();
    this.createProject = this.createProject.bind(this);
    this.getProjectsByUserId = this.getProjectsByUserId.bind(this);
    this.getProjectByUserIdAndProjectId = this.getProjectByUserIdAndProjectId.bind(this);
    this.updateProject = this.updateProject.bind(this);
  }

  async createProject(req, res) {
    try {
      const projectData = req.body;
      const userId = req.userId;
      const newProject = await this.projectService.createProject({ ...projectData, user_id: userId });
      res.status(201).json(newProject);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getProjectsByUserId(req, res) {
    try {
      const userId = req.userId;
      const projects = await this.projectService.getProjectsByUserId(userId);
      res.status(200).json(projects);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getProjectByUserIdAndProjectId(req, res) {
    try {
      const userId = req.userId;
      const { project_id } = req.params;
      const project = await this.projectService.getProjectByUserIdAndProjectId(userId, project_id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.status(200).json(project);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async updateProject(req, res) {
    try {
      const userId = req.userId;
      const { project_id } = req.params;
      const projectData = req.body;
      const updatedProject = await this.projectService.updateProject(project_id, userId, projectData);
      if (!updatedProject) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.status(200).json(updatedProject);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports = ProjectController;