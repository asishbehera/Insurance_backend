const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    message: {
      type: String,
      required: true
    },
    scheduledAt: {
      type: Date,
      required: true
    }
  },
  { timestamps: true }
);

// ✅ IMPORTANT: export MODEL, not schema
module.exports = mongoose.model("Message", messageSchema);