function C29(A) {
  let B = [];
  let Q = A.match(/^MCP server ["']([^"']+)["']/);
  if (Q && Q[1]) {
    B.push("mcp");
    B.push(Q[1].toLowerCase());
  } else {
    let Y = A.match(/^([^:[]+):/);
    if (Y && Y[1]) {
      B.push(Y[1].trim().toLowerCase());
    }
  }
  let Z = A.match(/^\[([^\]]+)]/);
  if (Z && Z[1]) {
    B.push(Z[1].trim().toLowerCase());
  }
  if (A.toLowerCase().includes("statsig event:")) {
    B.push("statsig");
  }
  let G = A.match(/:\s*([^:]+?)(?:\s+(?:type|mode|status|event))?:/);
  if (G && G[1]) {
    let Y = G[1].trim().toLowerCase();
    if (Y.length < 30 && !Y.includes(" ")) {
      B.push(Y);
    }
  }
  return Array.from(new Set(B));
}