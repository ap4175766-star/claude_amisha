class PromptEvaluator {
  constructor(max_concurrent_tasks = 3) {
    this.max_concurrent_tasks = max_concurrent_tasks;
  }

  async generate_dataset(task_description, prompt_inputs_spec, num_cases = 3) {
    const dataset = [];

    for (let i = 0; i < num_cases; i++) {
      const sample = {};

      for (let key in prompt_inputs_spec) {
        if (key === "height") sample[key] = 170;
        if (key === "weight") sample[key] = 70;
        if (key === "goal") sample[key] = "muscle gain";
        if (key === "restrictions") sample[key] = "none";
      }

      dataset.push(sample);
    }

    return dataset;
  }

  async run_evaluation(runPromptFn, dataset, extra_criteria) {
    const results = [];

    for (let item of dataset) {
      const output = await runPromptFn(item);

      results.push({
        input: item,
        output: output,
        score: this.grade(output, extra_criteria),
      });
    }

    return results;
  }

  grade(output, criteria) {
    let score = 0;

    if (output.includes("calories")) score++;
    if (output.includes("protein")) score++;
    if (output.includes("meal")) score++;

    return score;
  }
}

module.exports = PromptEvaluator;