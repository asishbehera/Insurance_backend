// services/upload.service.js

const Agent = require("../models/agent.model");
const User = require("../models/user.model");
const Account = require("../models/account.model");
const Category = require("../models/category.model");
const Carrier = require("../models/carrier.model");
const Policy = require("../models/policy.model");

/**
 * Process single row from XLSX/CSV
 */
exports.processRow = async (item) => {
  try {
    // 1️⃣ Agent
    const agent = await Agent.findOneAndUpdate(
      { name: item.agent },
      { name: item.agent },
      { upsert: true, new: true }
    );

    // 2️⃣ User
    const user = await User.findOneAndUpdate(
      { email: item.email },
      {
        firstName: item.firstname,
        dob: item.dob ? new Date(item.dob) : null,
        address: item.address,
        phoneNumber: item.phone,
        state: item.state,
        zipCode: item.zip,
        gender: item.gender,
        userType: item.userType
      },
      { upsert: true, new: true }
    );

    // 3️⃣ Account
    const account = await Account.findOneAndUpdate(
      { accountName: item.account_name, user: user._id },
      { accountName: item.account_name, user: user._id },
      { upsert: true, new: true }
    );

    // 4️⃣ Category (LOB)
    const category = await Category.findOneAndUpdate(
      { categoryName: item.category_name },
      { categoryName: item.category_name },
      { upsert: true, new: true }
    );

    // 5️⃣ Carrier
    const carrier = await Carrier.findOneAndUpdate(
      { companyName: item.company_name },
      { companyName: item.company_name },
      { upsert: true, new: true }
    );

    // 6️⃣ Policy
    const policy = await Policy.findOneAndUpdate(
      { policyNumber: item.policy_number },
      {
        policyNumber: item.policy_number,
        policyStartDate: item.policy_start_date
          ? new Date(item.policy_start_date)
          : null,
        policyEndDate: item.policy_end_date
          ? new Date(item.policy_end_date)
          : null,
        user: user._id,
        category: category._id,
        carrier: carrier._id
      },
      { upsert: true, new: true }
    );

    return policy;
  } catch (error) {
    console.error("Row processing error:", error.message);
    return null;
  }
};

/**
 * Process entire file data
 */
exports.processFileData = async (data) => {
  let success = 0;
  let failed = 0;

  for (const item of data) {
    const result = await this.processRow(item);

    if (result) success++;
    else failed++;
  }

  return {
    total: data.length,
    success,
    failed
  };
};