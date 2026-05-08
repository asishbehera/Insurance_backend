const mongoose = require("mongoose");

const policySchema = new mongoose.Schema({
  policyNumber: String,
  policyStartDate: Date,
  policyEndDate: Date,

  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  carrier: { type: mongoose.Schema.Types.ObjectId, ref: "Carrier" }
});

module.exports = mongoose.model("Policy", policySchema);