require("dotenv").config();

const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function chat() {
  const response = await client.messages.create({
    model: "claude-sonnet-4-0",
    max_tokens: 300,

    system: `
You are a patient math tutor.
Do not directly answer student's questions.
Guide them step by step.
`,

    messages: [
      {
        role: "user",
        content: "How do I solve 5x + 2 = 3?"
      }
    ]
  });

  console.log(response.content[0].text);
}

chat();