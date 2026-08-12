const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const AuthService = require("../services/auth.services");

class AuthMiddleware {
    constructor(authService) {
        this.authService = authService;
    }

    async authenticate(req, res, next) {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const token = authHeader.split(" ")[1];

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.userId = decoded.sub;
            next();
        } catch (error) {
            return res.status(401).json({ message: "Unauthorized" });
        }
    }
}

module.exports = AuthMiddleware;