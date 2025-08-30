function PS(A) {
  let B = A.trim();
  if (!B.startsWith("/")) {
    return null;
  }
  let Z = B.slice(1).split(" ");
  if (!Z[0]) {
    return null;
  }
  let G = Z[0];
  let Y = false;
  let I = 1;
  if (Z.length > 1 && Z[1] === "(MCP)") {
    G = G + " (MCP)";
    Y = true;
    I = 2;
  }
  let W = Z.slice(I).join(" ");
  return {
    commandName: G,
    args: W,
    isMcp: Y
  };
}