class CreateUserDto {
  constructor({ name, email, password }) {
    this.name = name;
    this.email = email;
    this.password = password;
  }
}

class UpdateUserDto {
  constructor({ name, email, password }) {
    this.name = name;
    this.email = email;
    this.password = password;
  }
}

class UserResponseDto {
  constructor({ user_id, name, email, status, created_at }) {
    this.id = user_id;
    this.name = name;
    this.email = email;
    this.status = status;
    this.createdAt = created_at;
  }
}

module.exports = {
  CreateUserDto,
  UpdateUserDto,
  UserResponseDto,
};
