function XS5(A, B, Q) {
  if (A === "stdio") {
    return B.createCanUseTool();
  } else if (A) {
    let Z = Q.find(G => G.name === A);
    if (!Z) {
      let G = `Error: MCP tool ${A} (passed via --permission-prompt-tool) not found. Available MCP tools: ${Q.map(Y => Y.name).join(", ") || "none"}`;
      process.stderr.write(`${G}
`);
      C5(1);
      throw new Error(G);
    }
    if (!Z.inputJSONSchema) {
      let G = `Error: tool ${A} (passed via --permission-prompt-tool) must be an MCP tool`;
      process.stderr.write(`${G}
`);
      C5(1);
      throw new Error(G);
    }
    return JS5(Z);
  }
  return O$;
}