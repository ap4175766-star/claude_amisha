const { askClaude } = require("../services/claudeService");

// normal + thinking toggle API
async function chat(req, res) {
  try {
    const { message, thinking } = req.body;

    const messages = [
      {
        role: "user",
        content: message,
      },
    ];

    const result = await askClaude(messages, thinking);

    res.json({
      reply: result.content,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
}

module.exports = { chat };