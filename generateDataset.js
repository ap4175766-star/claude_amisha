require("dotenv").config();
const Anthropic = require("@anthropic-ai/sdk");
const fs = require("fs");

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function generateDataset() {
  const prompt = `
Generate an evaluation dataset for AWS tasks.

Return only JSON array.

Generate 3 objects.

Example:
[
  {
    "task":"Create an S3 bucket policy"
  }
]
`;

  const response = await client.messages.create({
    model: "claude-3-haiku-20240307",
    max_tokens: 1000,
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  const text = response.content[0].text;

  fs.writeFileSync("dataset.json", text);

  console.log("Dataset saved successfully");
}

generateDataset();