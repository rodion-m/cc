function TS5(A) {
  if (process.env.CLAUDE_CODE_ENTRYPOINT) {
    return;
  }
  let B = process.argv.slice(2);
  let Q = B.indexOf("mcp");
  if (Q !== -1 && B[Q + 1] === "serve") {
    process.env.CLAUDE_CODE_ENTRYPOINT = "mcp";
    return;
  }
  process.env.CLAUDE_CODE_ENTRYPOINT = A ? "sdk-cli" : "cli";
}