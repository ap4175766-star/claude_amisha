require("dotenv").config();

const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function generateRule() {
  const response = await client.messages.create({
    model: "claude-sonnet-4-0",
    max_tokens: 300,

    messages: [
      {
        role: "user",
        content: "Generate a short AWS EventBridge rule in JSON",
      },
      {
        role: "assistant",
        content: "```json",
      },
    ],

    stop_sequences: ["```"],
  });

  console.log(response.content[0].text);
}

generateRule();