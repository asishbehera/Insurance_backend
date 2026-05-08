const express = require("express");
const controller = require("../controllers/policy.controller");

const router = express.Router();

router.get("/search", controller.searchPolicy);
router.get("/aggregate", controller.aggregatePolicy);

module.exports = router;