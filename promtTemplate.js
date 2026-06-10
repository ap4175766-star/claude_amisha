function createPrompt(question) {
  return `
Please answer the user's question:

${question}
`;
}

module.exports = createPrompt;