class Project {
  constructor(project_id, name, description, user_id, created_at) {
    this.project_id = project_id;
    this.name = name;
    this.description = description;
    this.user_id = user_id;
    this.created_at = created_at;
  }
}

module.exports = Project;