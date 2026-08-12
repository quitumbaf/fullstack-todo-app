const express = require("express");
const UserController = require("../controllers/user.controllers");
const AuthMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

const userController = new UserController();
const authMiddleware = new AuthMiddleware();

// router.use(authMiddleware.authenticate.bind(authMiddleware));
// router.get("/", authMiddleware.authenticate.bind(authMiddleware), userController.getAllUsers.bind(userController));
// router.get("/:id", authMiddleware.authenticate.bind(authMiddleware), userController.getUserById.bind(userController));
router.post("/", userController.createUser.bind(userController));
router.put("/:id", authMiddleware.authenticate.bind(authMiddleware), userController.updateUser.bind(userController));
// router.delete("/:id", authMiddleware.authenticate.bind(authMiddleware), userController.deleteUser.bind(userController));

module.exports = router;
