const pool = require("../database/connection");
const User = require("../models/user.model");

class UserRepository {

  SELECT_USER_FIELDS = "user_id, name, email, status, created_at";

  async createUser(userData) {
    const { name, email, password } = userData;
  
    const query = "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING " + this.SELECT_USER_FIELDS;
    const values = [name, email, password];

    try {
      const result = await pool.query(query, values);
      return new User(result.rows[0]);
    } catch (error) {
      throw new Error("Error creating user: " + error.message);
    }
  }

  async existsByEmail(email) {
    const query = "SELECT 1 FROM users WHERE email = $1";
    const values = [email];

    try {
      const result = await pool.query(query, values);
      return result.rows.length > 0;
    } catch (error) {
      // throw new Error("Error checking if user exists by email: " + error.message);
      return false; // Return false if there's an error checking the email
    }
  }

  async getUserByEmail(email) {
    const query = "SELECT " + this.SELECT_USER_FIELDS + ", password_hash FROM users WHERE email = $1";
    const values = [email];

    return this.getUser(query, values);
  }

  async getUser(query, values) {
    try {
      const result = await pool.query(query, values);
      if (result.rows.length === 0) {
        return null;
      }
      console.log("User found in repository:", result.rows[0]);
      return new User(result.rows[0]);
    } catch (error) {
      throw new Error("Error fetching user: " + error.message);
    }
  }

  async getUserById(id) {
    const query = "SELECT " + this.SELECT_USER_FIELDS + " FROM users WHERE user_id = $1";
    const values = [id];

    return this.getUser(query, values);
  }

  async getAllUsers() {
    const query = "SELECT " + this.SELECT_USER_FIELDS + " FROM users";

    try {
      const result = await pool.query(query);
      return result.rows.map(row => new User(row));
    } catch (error) {
      throw new Error("Error fetching all users: " + error.message);
    }
  }

  async updateUser(id, userData) {
    const { name, email, password } = userData;
    const query = "UPDATE users SET name = $1, email = $2, password_hash = $3 WHERE user_id = $4 RETURNING " + this.SELECT_USER_FIELDS;
    const values = [name, email, await this.hashPassword(password), id];

    try {
      const result = await pool.query(query, values);
      if (result.rows.length === 0) {
        return null;
      }
      return new User(result.rows[0]);
    } catch (error) {
      throw new Error("Error updating user: " + error.message);
    }
  }

  async deleteUser(id) {
    const query = "DELETE FROM users WHERE user_id = $1 RETURNING *";
    const values = [id];

    try {
      const result = await pool.query(query, values);
      if (result.rows.length === 0) {
        return null;
      }
      return new User(result.rows[0]);
    } catch (error) {
      throw new Error("Error deleting user: " + error.message);
    }
  }
}

module.exports = UserRepository;