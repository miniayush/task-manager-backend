const cron = require("node-cron");
const Task = require("../tasks/taskModel");

function startReminderService(app) {
  const io = app.get("io");

  cron.schedule("* * * * *", async () => {
    console.log("cron job running");
    const now = new Date();
    const upcoming = new Date(now.getTime() + 60 * 1000);

    const tasks = await Task.find({
      reminder: { $gte: now, $lte: upcoming },
    }).populate("userId");

    tasks.forEach((task) => {
      const userId = task.userId._id.toString();

      // Emit event to frontend (to all sockets of this user)
      io.to(userId).emit("taskReminder", {
        taskId: task._id,
        title: task.title,
        dueDate: task.dueDate,
      });
    });
  });
}

module.exports = { startReminderService };
