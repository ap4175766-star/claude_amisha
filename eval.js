const fs = require("fs");
const Anthropic = require("@anthropic-ai/sdk");
const gradeByModel = require("./grader");

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function runPrompt(task) {
  const response = await client.messages.create({
    model: "claude-sonnet-4-0",
    max_tokens: 1000,
    messages: [
      {
        role: "user",
        content: task
      }
    ]
  });

  return response.content[0].text;
}

async function runEval() {
  const dataset = JSON.parse(
    fs.readFileSync("./dataset.json")
  );

  const results = [];

  for (const testCase of dataset) {
    const output = await runPrompt(testCase.task);

    const grade = await gradeByModel(
      testCase.task,
      output
    );

    results.push({
      task: testCase.task,
      output,
      grade
    });
  }

  console.log(results);
}

runEval();