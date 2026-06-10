require("dotenv").config();

const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function chat() {
  const response = await client.messages.create({
    model: "claude-sonnet-4-0",
    max_tokens: 300,
    messages: [
      {
        role: "user",
        content: "My name is Amisha."
      },
      {
        role: "assistant",
        content: "Nice to meet you Amisha!"
      },
      {
        role: "user",
        content: "What is my name?"
      }
    ]
  });

  console.log(response.content[0].text);
}

chat();