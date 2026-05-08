const express = require("express");
const controller = require("../controllers/message.controller");

const router = express.Router();

router.post("/", controller.scheduleMessage);

module.exports = router;