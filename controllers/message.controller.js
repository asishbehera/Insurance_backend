const Message = require("../models/message.model");

exports.scheduleMessage = async (req, res) => {
  const { message, day, time } = req.body;

  const scheduledAt = new Date(`${day}T${time}`);

  await Message.create({ message, scheduledAt });

  res.json({ message: "Scheduled" });
};