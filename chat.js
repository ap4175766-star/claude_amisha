require("dotenv").config();

const Anthropic = require("@anthropic-ai/sdk");
const readline = require("readline");

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const messages = [];

function ask() {
  rl.question("You: ", async (input) => {
    messages.push({
      role: "user",
      content: input,
    });

    const response = await client.messages.create({
      model: "claude-sonnet-4-0",
      max_tokens: 300,
      messages,
    });

    const reply = response.content[0].text;

    console.log("Claude:", reply);

    messages.push({
      role: "assistant",
      content: reply,
    });

    ask();
  });
}

ask();