const policyService = require("../services/policy.service");

exports.searchPolicy = async (req, res) => {
  try {
    const { username } = req.query;

    const data = await policyService.searchByUsername(username);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.aggregatePolicy = async (req, res) => {
  try {
    const data = await policyService.aggregatePoliciesByUser();

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};