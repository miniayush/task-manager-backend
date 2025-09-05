const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      enum: ["Work", "Personal", "Other"],
      default: "Other",
    },
    priority: {
      type: Number,
      enum: [0, 1, 2, 3], // 0: Low, 1: Medium, 2: High, 3: Urgent
      default: 1,
    },
    status: {
      type: String,
      enum: ["To Do", "In Progress", "Done"],
      default: "To Do",
    },
    startDate: Date,
    dueDate: Date,
    reminder: Date,
    recurrence: {
      type: String,
      enum: ["None", "Daily", "Weekly", "Custom"],
      default: "None",
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);
