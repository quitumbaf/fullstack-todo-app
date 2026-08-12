const ProjectRepository = require("../repositories/project.repositories");
const Project = require("../models/project.model");

class ProjectServices {
  constructor() {
    this.projectRepository = new ProjectRepository();
  }

  async createProject(projectData) {
    return this.projectRepository.createProject(projectData);
  }

  async getProjectsByUserId(user_id) {
    return this.projectRepository.getProjectsByUserId(user_id);
  }

  async getProjectByUserIdAndProjectId(user_id, project_id) {
    return this.projectRepository.getProjectByUserIdAndProjectId(user_id, project_id);
  }

  async updateProject(project_id, user_id, projectData) {
    return this.projectRepository.updateProject(project_id, user_id, projectData);
  }
}

module.exports = ProjectServices;