const fs = require("fs");
const askClaude = require("./claudeService");

async function runPrompt(testCase) {
  const prompt = `
Please solve the following task:

${testCase.task}
`;

  const output = await askClaude(prompt);

  return output;
}

async function runTestCase(testCase) {
  const output = await runPrompt(testCase);

  return {
    output,
    test_case: testCase,
    score: 10,
  };
}

async function runEval(dataset) {
  const results = [];

  for (const testCase of dataset) {
    const result = await runTestCase(testCase);
    results.push(result);
  }

  return results;
}

async function start() {
  const dataset = JSON.parse(
    fs.readFileSync("dataset.json", "utf8")
  );

  const results = await runEval(dataset);

  console.log(JSON.stringify(results, null, 2));
}

start();