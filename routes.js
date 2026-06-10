// routes.js

const express = require("express");
const router = express.Router();

const {
  getCurrentDatetime,
  addDays,
  setReminder,
} = require("./tools");


// 🟢 Get time
router.get("/time", (req, res) => {
  const result = getCurrentDatetime(req.query.format);
  res.json({ result });
});


// 🟡 Add days
router.post("/add-days", (req, res) => {
  const { date, days } = req.body;
  const result = addDays(date, days);
  res.json({ result });
});


// 🔵 Reminder
router.post("/reminder", (req, res) => {
  const { message, time } = req.body;
  const result = setReminder(message, time);
  res.json(result);
});


module.exports = router;