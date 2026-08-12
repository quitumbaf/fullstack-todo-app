const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const UserRepository = require("../repositories/user.repositories");
const { validateEmail } = require("../validators/user.validator");

class AuthService {

    constructor() {
        this.userRepository = new UserRepository();
    }

    async login(email, password) {
        const errors = validateEmail({ email });

        if (errors.length > 0) {
            throw new Error(errors.join(", "));
        }

        const user = await this.userRepository.getUserByEmail(email);
        const message = "Invalid email or password";

        if (!user) {
            throw new Error(message);
        }

        const isPasswordValid = await bcrypt.compare(password, user.password_hash);

        if (!isPasswordValid) {
            throw new Error(message);
        }

        const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || "1h",
        });

        return token;
    }
}

module.exports = AuthService;