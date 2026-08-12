require("dotenv").config();

const express = require("express");
const userRoutes = require("./routes/user.routes");
const welcomeRoutes = require("./routes/welcome.routes");
const authRoutes = require("./routes/auth.routes");
const projectRoutes = require("./routes/project.routes");
const taskRoutes = require("./routes/task.routes");

const app = express();

app.use(express.json());

app.use("/", welcomeRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/projects", projectRoutes);
app.use("/api/v1/projects", taskRoutes);

module.exports = app;
