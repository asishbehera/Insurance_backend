const cron = require("node-cron");
const schedulerService = require("../services/scheduler.service");

cron.schedule("* * * * *", async () => {
  console.log("Running scheduler...");
  await schedulerService.runScheduler();
});