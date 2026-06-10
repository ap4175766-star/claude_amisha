// chunker.js

function chunkByChar(text, chunkSize = 150, overlap = 20) {
  let chunks = [];
  let start = 0;

  while (start < text.length) {
    let end = Math.min(start + chunkSize, text.length);

    let chunk = text.slice(start, end);
    chunks.push(chunk);

    start = end - overlap;

    if (start < 0) start = 0;
  }

  return chunks;
}

module.exports = { chunkByChar };