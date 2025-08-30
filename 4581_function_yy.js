function yy(A) {
  let B = A.split("__");
  let [Q, Z, ...G] = B;
  if (Q !== "mcp" || !Z) {
    return null;
  }
  let Y = G.length > 0 ? G.join("__") : undefined;
  return {
    serverName: Z,
    toolName: Y
  };
}