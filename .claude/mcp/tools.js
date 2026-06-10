function getCurrentTime() {
  return new Date().toISOString();
}

function addNumbers(a, b) {
  return a + b;
}

module.exports = {
  getCurrentTime,
  addNumbers,
};