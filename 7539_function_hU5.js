function hU5(A = []) {
  let B = [];
  A.filter(Z => Z.name !== "ide").forEach(Z => {
    B.push({
      label: Z.name,
      type: Z.type === "failed" ? "error" : Z.type === "pending" ? "info" : "check"
    });
  });
  if (B.length === 0) {
    return null;
  }
  return {
    title: "MCP servers",
    command: "/mcp",
    items: B
  };
}