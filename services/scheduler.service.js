const Message = require("../models/message.model");

/**
 * ⏰ Execute scheduled messages
 */
exports.runScheduler = async () => {
  try {
    const now = new Date();

    const messages = await Message.find({
      scheduledAt: { $lte: now }
    });

    for (const msg of messages) {
      console.log("Executing Message:", msg.message);

      // 👉 Here you can integrate:
      // - Email service
      // - Notification service
      // - Queue system

      await Message.deleteOne({ _id: msg._id });
    }
  } catch (error) {
    console.error("Scheduler error:", error.message);
  }
};