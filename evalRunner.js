const PromptEvaluator = require("./promptEvaluator");
const runPrompt = require("./runPrompt");

async function main() {
  const evaluator = new PromptEvaluator();

  const dataset = [
    { height: 170, weight: 70, goal: "muscle gain", restrictions: "none" },
    { height: 160, weight: 55, goal: "fat loss", restrictions: "vegetarian" }
  ];

  const results = await evaluator.run_evaluation(runPrompt, dataset);

  console.log(JSON.stringify(results, null, 2));
}

main();