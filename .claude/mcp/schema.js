const toolsSchema = [
  {
    name: "getCurrentTime",
    description: "Returns current server time",
    input_schema: {
      type: "object",
      properties: {},
      required: [],
    },
  },
  {
    name: "addNumbers",
    description: "Adds two numbers",
    input_schema: {
      type: "object",
      properties: {
        a: { type: "number" },
        b: { type: "number" },
      },
      required: ["a", "b"],
    },
  },
];

module.exports = toolsSchema;