// tools.js

// TOOL FUNCTION
function getCurrentDatetime(dateFormat = "ISO") {
  const now = new Date();

  if (dateFormat === "time") return now.toLocaleTimeString();
  if (dateFormat === "date") return now.toLocaleDateString();

  return now.toISOString();
}

// TOOL SCHEMA
const getCurrentDatetimeSchema = {
  name: "get_current_datetime",
  description:
    "Returns the current date and time in different formats like ISO, time, or date. Use this when user asks for current time or date.",
  input_schema: {
    type: "object",
    properties: {
      dateFormat: {
        type: "string",
        description: "Format of datetime output: ISO, time, or date",
        default: "ISO",
      },
    },
    required: [],
  },
};

// 🟡 2. Add days to date tool
function addDays(dateStr, days) {
  const date = new Date(dateStr);
  date.setDate(date.getDate() + Number(days));
  return date.toISOString();
}

const addDaysSchema = {
  name: "add_days",
  description:
    "Adds number of days to a given date and returns updated date in ISO format.",
  input_schema: {
    type: "object",
    properties: {
      dateStr: {
        type: "string",
        description: "Base date in YYYY-MM-DD format",
      },
      days: {
        type: "number",
        description: "Number of days to add",
      },
    },
    required: ["dateStr", "days"],
  },
};

// 🔵 3. Set reminder tool (mock)
function setReminder(message, time) {
  return {
    status: "reminder_set",
    message,
    time,
  };
}

const setReminderSchema = {
  name: "set_reminder",
  description:
    "Creates a reminder with message and time. Use when user wants to set reminders or alerts.",
  input_schema: {
    type: "object",
    properties: {
      message: {
        type: "string",
        description: "Reminder message",
      },
      time: {
        type: "string",
        description: "Time for reminder",
      },
    },
    required: ["message", "time"],
  },
};

// 📤 export all tools
module.exports = {
  getCurrentDatetime,
  addDays,
  setReminder,
};