const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || "todolist",
  user: process.env.DB_USER || "todolist",
  password: process.env.DB_PASSWORD || "secretpassword",
});

module.exports = pool;
