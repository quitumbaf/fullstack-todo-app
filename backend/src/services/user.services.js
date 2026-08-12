const bcrypt = require("bcrypt");
const UserRepository = require("../repositories/user.repositories");
const validator = require("../validators/user.validator");
const { CreateUserDto, UpdateUserDto, UserResponseDto } = require("../dto/user.dto");

class UserService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  async createUser(userData) {
    const dto = new CreateUserDto(userData);

    const errors = validator.validateCreateUser(dto);

    if (errors.length > 0) {
      throw new Error(errors.join(", "));
    }

    await this.existsByEmail(dto.email);

    const hashedPassword = await bcrypt.hash(dto.password, 12);

    return await this.userRepository.createUser({
      name: dto.name.trim(),
      email: dto.email.toLowerCase().trim(),
      password: hashedPassword,
    });
  }

  async existsByEmail(email) {
    const userExists = await this.userRepository.existsByEmail(email);
    if (userExists) {
      throw new Error("User with this email already exists");
    }
  }

  async getAllUsers() {
    return await this.userRepository.getAllUsers();
  }

  async getUserById(id) {
    return await this.userRepository.getUserById(id);
  }

  async updateUser(id, userData) {
    return await this.userRepository.updateUser(id, userData);
  }

  async deleteUser(id) {
    return await this.userRepository.deleteUser(id);
  }
}

module.exports = UserService;