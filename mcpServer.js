const { Server } = require("@modelcontextprotocol/sdk/server");
const { z } = require("zod");

const {
  readDocument,
  editDocument,
} = require("./.claude/tools/documentTools");

const mcpServer = new Server(
  {
    name: "DocumentMCP",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Read Tool
mcpServer.tool(
  "read_doc_contents",
  {
    docId: z.string(),
  },
  async ({ docId }) => {
    return {
      content: [
        {
          type: "text",
          text: readDocument(docId),
        },
      ],
    };
  }
);

// Edit Tool
mcpServer.tool(
  "edit_document",
  {
    docId: z.string(),
    oldStr: z.string(),
    newStr: z.string(),
  },
  async ({ docId, oldStr, newStr }) => {
    const updated = editDocument(
      docId,
      oldStr,
      newStr
    );

    return {
      content: [
        {
          type: "text",
          text: updated,
        },
      ],
    };
  }
);

module.exports = mcpServer;