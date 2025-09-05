const Task = require("./taskModel");
const { successResponse, errorResponse } = require("../utils/apiResponse");

// Create Task
exports.createTask = async (req, res) => {
  try {
    const task = new Task({ ...req.body, userId: req.user.id }); // assuming auth middleware sets req.user
    await task.save();
    res.status(201).json(successResponse(task, "Task created", 201));
  } catch (err) {
    res
      .status(400)
      .json(errorResponse("Task creation failed", 400, err.message));
  }
};

// Get All Tasks (with optional filters)
exports.getTasks = async (req, res) => {
  try {
    const { sort, ...filters } = req.query;
    filters.userId = req.user.id;

    const sortArr = sort ? sort.split(",") : [];
    sortArr.push("-updatedAt");
    const sortFields = sortArr.join(" ");
    const tasks = await Task.find(filters).sort(sortFields);
    res.json(successResponse(tasks, "Tasks fetched successfully"));
  } catch (err) {
    res
      .status(500)
      .json(errorResponse("Failed to fetch tasks", 500, err.message));
  }
};

// Get Single Task
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!task)
      return res.status(404).json(errorResponse("Task not found", 404));
    res.json(successResponse(task, "Task details fetched"));
  } catch (err) {
    res
      .status(500)
      .json(errorResponse("Failed to fetch task", 500, err.message));
  }
};

// Update Task
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );
    if (!task)
      return res.status(404).json(errorResponse("Task not found", 404));
    res.json(successResponse(task, "Task updated successfully"));
  } catch (err) {
    res
      .status(400)
      .json(errorResponse("Failed to update task", 400, err.message));
  }
};

// Delete Task
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!task)
      return res.status(404).json(errorResponse("Task not found", 404));
    res.json(successResponse(null, "Task deleted successfully"));
  } catch (err) {
    res
      .status(500)
      .json(errorResponse("Failed to delete task", 500, err.message));
  }
};
