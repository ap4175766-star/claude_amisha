require("dotenv").config();

const Anthropic = require("@anthropic-ai/sdk");
const testCases = [
  "MERN is a stack consisting of MongoDB, Express, React and Node.js.",
  "Claude is an AI assistant developed by Anthropic.",
  "JavaScript is used for frontend and backend development."
];
const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function summarize(text) {
  const response = await client.messages.create({
    model: "claude-sonnet-4-0",
    max_tokens: 100,
    messages: [
      {
        role: "user",
        content: `Summarize in one sentence:\n${text}`
      }
    ]
  });

  return response.content[0].text;
}
async function runEval() {
  for (const item of testCases) {
    const result = await summarize(item);

    console.log("Input:");
    console.log(item);

    console.log("Output:");
    console.log(result);

    console.log("----------------");
  }
}

runEval();