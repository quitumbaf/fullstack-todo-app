const AuthService = require('../services/auth.services');

class AuthController {
    constructor() {
        this.authService = new AuthService();
        this.login = this.login.bind(this);
    }

    async login(req, res) {
        try {
            const { email, password } = req.body;
            const token = await this.authService.login(email, password);
            res.status(200).json({ token });
        } catch (error) {
            res.status(401).json({ error: error.message });
        }
    }
}

module.exports = AuthController;