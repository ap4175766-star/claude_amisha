const express = require("express");
const router = express.Router();

const { chat } = require("../controllers/claudeController");

router.post("/chat", chat);

module.exports = router;