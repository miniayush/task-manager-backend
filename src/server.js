const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const http = require("http");
const { Server } = require("socket.io");

const { startReminderService } = require("./services/reminderService");

const { successResponse } = require("./utils/apiResponse");

const taskRoutes = require("./tasks/taskRoutes");
const userRoutes = require("./users/userRoutes");
dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

app.set("io", io);
// Middlewar
app.use(express.json());
app.use(cors());

//health check
app.get("/", (req, res) => {
  res.json(successResponse("Welcome to app!"));
});

// Routes
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);

// Socket.IO connection
io.on("connection", (socket) => {
  console.log("New client connected");

  socket.on("join", (userId) => {
    console.log(`User ${userId} joined room`);
    socket.join(userId); // join the user-specific room
  });
});

const PORT = process.env.PORT || 5000;
// Connect DB
console.log(process.env.PORT);
mongoose
  .connect(
    process.env.MONGO_URI.replace("<db_user>", process.env.USER).replace(
      "<db_password>",
      process.env.PASSWORD
    )
  )
  .then(() => {
    console.log("MongoDB Connected");
    server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    startReminderService(app); // move inside after server starts
  })
  .catch((err) => console.error(err));

startReminderService(app);
