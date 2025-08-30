function ZSB({
  data: A
}) {
  let {
    categories: B,
    totalTokens: Q,
    rawMaxTokens: Z,
    percentage: G,
    gridRows: Y,
    model: I,
    memoryFiles: W,
    mcpTools: J,
    agents: X,
    messageBreakdown: F
  } = A;
  let {
    columns: V
  } = CQ();
  let K = V < 80;
  let H = B.filter(z => z.tokens > 0 && z.name !== "Free space");
  return L2.createElement(k, {
    flexDirection: "column",
    padding: K ? 0 : 1
  }, L2.createElement(k, {
    flexDirection: "row",
    gap: 2,
    alignItems: "center"
  }, L2.createElement(k, {
    flexDirection: "column",
    flexShrink: 0
  }, Y.map((z, D) => L2.createElement(k, {
    key: D,
    flexDirection: "row",
    marginLeft: -1
  }, z.map((C, w) => C.categoryName === "Free space" ? L2.createElement(O, {
    key: w,
    color: "secondaryText"
  }, "⛶ ") : L2.createElement(O, {
    key: w,
    color: C.color
  }, C.squareFullness >= 0.7 ? "⛁ " : "⛀ "))))), L2.createElement(k, {
    flexDirection: "column",
    gap: 0,
    flexShrink: 0
  }, L2.createElement(O, {
    bold: true
  }, "Context Usage"), L2.createElement(O, {
    dimColor: true
  }, I, " • ", Math.round(Q / 1000), "k/", Math.round(Z / 1000), "k tokens (", G, "%)"), L2.createElement(O, null, " "), H.map((z, D) => L2.createElement(k, {
    key: D
  }, L2.createElement(O, {
    color: z.color
  }, "⛁"), L2.createElement(O, null, " ", z.name, ": "), L2.createElement(O, {
    dimColor: true
  }, z.tokens < 1000 ? `${z.tokens}` : `${(z.tokens / 1000).toFixed(1)}k`, " ", "tokens (", (z.tokens / Z * 100).toFixed(1), "%)"))), (B.find(z => z.name === "Free space")?.tokens ?? 0) > 0 && L2.createElement(k, null, L2.createElement(O, {
    color: "secondaryText"
  }, "⛶"), L2.createElement(O, null, " Free space: "), L2.createElement(O, {
    dimColor: true
  }, ((B.find(z => z.name === "Free space")?.tokens || 0) / 1000).toFixed(1), "k (", ((B.find(z => z.name === "Free space")?.tokens || 0) / Z * 100).toFixed(1), "%)")))), L2.createElement(k, {
    flexDirection: "column",
    marginLeft: -1
  }, J.length > 0 && L2.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, L2.createElement(k, null, L2.createElement(O, {
    bold: true
  }, "MCP tools"), L2.createElement(O, {
    color: "secondaryText"
  }, " · /mcp")), J.map((z, D) => L2.createElement(k, {
    key: D
  }, L2.createElement(O, null, "└ ", z.name, " (", z.serverName, "):", " "), L2.createElement(O, {
    color: "secondaryText"
  }, z.tokens < 1000 ? `${z.tokens}` : `${(z.tokens / 1000).toFixed(1)}k`, " ", "tokens")))), X.length > 0 && L2.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, L2.createElement(k, null, L2.createElement(O, {
    bold: true
  }, "Custom agents"), L2.createElement(O, {
    color: "secondaryText"
  }, " · /agents")), X.map((z, D) => {
    let C = z.source === "projectSettings" ? "Project" : z.source === "userSettings" ? "User" : z.source === "localSettings" ? "Local" : z.source === "flagSettings" ? "Flag" : z.source === "policySettings" ? "Policy" : z.source === "plugin" ? "Plugin" : z.source === "built-in" ? "Built-in" : String(z.source);
    return L2.createElement(k, {
      key: D
    }, L2.createElement(O, null, "└ ", z.agentType, " (", C, "):", " "), L2.createElement(O, {
      color: "secondaryText"
    }, z.tokens < 1000 ? `${z.tokens}` : `${(z.tokens / 1000).toFixed(1)}k`, " ", "tokens"));
  })), W.length > 0 && L2.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, L2.createElement(k, null, L2.createElement(O, {
    bold: true
  }, "Memory files"), L2.createElement(O, {
    color: "secondaryText"
  }, " · /memory")), W.map((z, D) => L2.createElement(k, {
    key: D
  }, L2.createElement(O, null, "└ ", z.type, " (", z.path, "):", " "), L2.createElement(O, {
    color: "secondaryText"
  }, z.tokens < 1000 ? `${z.tokens}` : `${(z.tokens / 1000).toFixed(1)}k`, " ", "tokens")))), F && false));
}