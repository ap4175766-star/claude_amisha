const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function gradeByModel(task, output) {
  const response = await client.messages.create({
    model: "claude-sonnet-4-0",
    max_tokens: 500,
    messages: [
      {
        role: "user",
        content: `
You are an expert code reviewer.

Task:
${task}

Solution:
${output}

Return JSON:
{
  "strengths": [],
  "weaknesses": [],
  "reasoning": "",
  "score": 1-10
}
`
      }
    ]
  });

  return response.content[0].text;
}

module.exports = gradeByModel;