require("dotenv").config();

const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function chat() {
  const response = await client.messages.create({
    model: "claude-sonnet-4-0",
    max_tokens: 300,

    temperature: 0.0, // Yahan temperature add kiya

    messages: [
      {
        role: "user",
        content: "Give me a movie idea"
      }
    ]
  });

  console.log(response.content[0].text);
}

chat();