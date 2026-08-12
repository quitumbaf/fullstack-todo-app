const Project = require("../models/project.model");
const pool = require("../database/connection");

class ProjectRepository {
  SELECT_PROJECT_FIELDS = "project_id, name, description, created_at";

  async createProject(projectData) {
    const { name, description, user_id } = projectData;

    const query = "INSERT INTO projects (name, description, user_id) VALUES ($1, $2, $3) RETURNING " + this.SELECT_PROJECT_FIELDS;
    const values = [name, description, user_id];

    try {
      const result = await pool.query(query, values);
      return new Project(result.rows[0]);
    } catch (error) {
      throw new Error("Error creating project: " + error.message);
    }
  }

  async getProjectsByUserId(user_id) {
    const query = "SELECT " + this.SELECT_PROJECT_FIELDS + " FROM projects WHERE user_id = $1";
    const values = [user_id];

    try {
      const result = await pool.query(query, values);
      return result.rows.map(row => new Project(row));
    } catch (error) {
      throw new Error("Error fetching projects by user ID: " + error.message);
    }
  }

  async getProjectByUserIdAndProjectId(user_id, project_id) {
    const query = "SELECT " + this.SELECT_PROJECT_FIELDS + " FROM projects WHERE user_id = $1 AND project_id = $2";
    const values = [user_id, project_id];

    try {
      const result = await pool.query(query, values);
      if (result.rows.length === 0) {
        return null;
      }
      return new Project(result.rows[0]);
    } catch (error) {
      throw new Error("Error fetching project by user ID and project ID: " + error.message);
    }
  }

  async updateProject(project_id, user_id, projectData) {
    const { name, description } = projectData;

    const query = "UPDATE projects SET name = $1, description = $2 WHERE project_id = $3 AND user_id = $4 RETURNING " + this.SELECT_PROJECT_FIELDS;
    const values = [name, description, project_id, user_id];

    try {
      const result = await pool.query(query, values);
      if (result.rows.length === 0) {
        return null;
      }
      return new Project(result.rows[0]);
    } catch (error) {
      throw new Error("Error updating project: " + error.message);
    }
  }

}

module.exports = ProjectRepository;