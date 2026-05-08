const mongoose = require("mongoose");
const Policy = require("../models/policy.model");

/**
 * 🔍 Search policies by username
 */
exports.searchByUsername = async (username) => {
  try {
    const data = await Policy.aggregate([
      {
        $lookup: {
          from: "users",
          localField: "user",
          foreignField: "_id",
          as: "user"
        }
      },

      {
        $unwind: "$user"
      },

      {
        $match: {
          "user.firstName": {
            $regex: username,
            $options: "i"
          }
        }
      },

      {
        $project: {
          _id: 1,
          policyNumber: 1,
          policyStartDate: 1,
          policyEndDate: 1,
          "user.firstName": 1,
          "user.email": 1
        }
      }
    ]);

    return data;

  } catch (error) {
    throw new Error(error.message);
  }
};


/**
 * 📊 Aggregate policies by user
 */
exports.aggregatePoliciesByUser = async (userId) => {
  try {

    const data = await Policy.aggregate([

      {
        $match: {
          user: new mongoose.Types.ObjectId(userId)
        }
      },

      {
        $lookup: {
          from: "users",
          localField: "user",
          foreignField: "_id",
          as: "user"
          
        }
      },

      {
        $unwind: "$user"
        
      },

      {
        $group: {
          _id: "$user._id",

          name: {
            $first: "$user.firstName"
          },

          email: {
            $first: "$user.email"
          },

          totalPolicies: {
            $sum: 1
          }
        }
      },

      {
        $project: {
          _id: 0,
          userId: "$_id",
          name: 1,
          email: 1,
          totalPolicies: 1
        }
      }

    ]);

    return data[0] || null;

  } catch (error) {
    throw new Error(error.message);
  }
};