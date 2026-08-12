const validator = require("validator");

const validateCreateUser = ({ name, email, password }) => {
  const errors = [];

  if (!name || name.trim().length < 2) {
    errors.push("Name must contain at least 2 characters");
  }

  if (!email || !validator.isEmail(email)) {
    errors.push("Invalid email");
  }

  if (!password || password.length < 3) {
    errors.push("Password must contain at least 3 characters");
  }

  return errors;
};

const validateEmail = ({ email }) => {
  const errors = [];

  if (!email || !validator.isEmail(email)) {
    errors.push("Invalid email");
  }

  return errors;
}

const validateUpdateUser = ({ name, email, password }) => {
  const errors = [];

  if (name !== undefined && name.trim().length < 2) {
    errors.push("Name must contain at least 2 characters");
  }

  if (email !== undefined && !validator.isEmail(email)) {
    errors.push("Invalid email");
  }

  if (password !== undefined && password.length < 3) {
    errors.push("Password must contain at least 3 characters");
  }

  return errors;
};

module.exports = {
  validateCreateUser,
  validateUpdateUser,
  validateEmail,
};
