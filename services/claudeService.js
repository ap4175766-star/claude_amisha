const axios = require("axios");

async function askClaude(messages, useThinking = false) {
  const payload = {
    model: "claude-3-5-sonnet-20240620",
    max_tokens: 2000,
    messages: messages,
  };

  // ⭐ EXTENDED THINKING ADD HERE
  if (useThinking) {
    payload.thinking = {
      type: "enabled",
      budget: 1024,
    };
  }

  const response = await axios.post(
    "https://api.anthropic.com/v1/messages",
    payload,
    {
      headers: {
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
    }
  );

  return response.data;
}

module.exports = { askClaude };