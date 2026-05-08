const express = require("express");
const connectDB = require("./config/db");

const uploadRoutes = require("./routes/upload.routes");
const policyRoutes = require("./routes/policy.routes");
const messageRoutes = require("./routes/message.routes");

const cpuMonitor = require("./utils/cpuMonitor");
require("./utils/scheduler");

const app = express();

connectDB();

app.use(express.json());

app.use("/api/upload", uploadRoutes);
app.use("/api/policy", policyRoutes);
app.use("/api/message", messageRoutes);

module.exports = app;