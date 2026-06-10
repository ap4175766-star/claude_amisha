const express = require("express");
const app = express();
app.use(express.json());

// 🔥 imports
const { getCurrentDatetime } = require("./tools");
const { chunkByChar } = require("./chunker");
const { generateEmbedding } = require("./embedder");
const {mcpServer} =require("./mcpServer");
app.get("/",(req,res)=>{
  res.send("MCP server running");
})

// ----------------------------
// CHUNK API
// ----------------------------
app.post("/chunk", (req, res) => {
  const text = req.body.text;

  const chunks = chunkByChar(text, 100, 10);

  res.json({
    totalChunks: chunks.length,
    chunks: chunks,
  });
});

// ----------------------------
// EMBED API
// ----------------------------
app.post("/embed", async (req, res) => {
  try {
    const text = req.body.text;

    if (!text) {
      return res.status(400).json({ error: "text is required" });
    }

    const chunks = chunkByChar(text, 100, 10);

    let results = [];

    for (let chunk of chunks) {
      const embedding = await generateEmbedding(chunk);

      results.push({
        chunk,
        embedding,
      });
    }

    res.json({
      totalChunks: chunks.length,
      data: results,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// ----------------------------
// START SERVER
// ----------------------------
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});