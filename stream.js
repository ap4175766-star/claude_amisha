require("dotenv").config();

const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function streamResponse() {
  const stream = await client.messages.stream({
    model: "claude-sonnet-4-0",
    max_tokens: 500,
    messages: [
      {
        role: "user",
        content: "Write a short story about AI",
      },
    ],
  });

  for await (const text of stream.textStream) {
    process.stdout.write(text);
  }

  console.log("\n\nStreaming Complete!");
}

streamResponse();