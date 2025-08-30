async function jS5(A, B) {
  if (!process.stdin.isTTY && !process.argv.includes("mcp")) {
    if (B === "stream-json") {
      return process.stdin;
    }
    process.stdin.setEncoding("utf8");
    let Q = "";
    process.stdin.on("data", Z => {
      Q += Z;
    });
    await new Promise(Z => {
      process.stdin.on("end", Z);
    });
    return [A, Q].filter(Boolean).join(`
`);
  }
  return A;
}