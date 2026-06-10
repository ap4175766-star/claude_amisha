const express = require("express");
const router = express.Router();
const tools = require("./.claude/mcp/tools")

router.post("/run-tool", (req, res) => {
  const { toolName, args } = req.body;

  if (typeof tools[toolName] === "function") {
    const result = tools[toolName](...Object.values(args));
    return res.json({ result });
  }

  res.status(400).json({ error: "Tool not found" });
});

module.exports = router;