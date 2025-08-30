async function PS5() {
  j9B();
  if (process.argv[2] === "--ripgrep") {
    let J = process.argv.slice(3);
    process.exit(OmB(J));
  }
  process.on("exit", () => {
    kS5();
  });
  process.on("SIGINT", () => {
    process.exit(0);
  });
  let A = process.argv.slice(2);
  let B = A.includes("-p") || A.includes("--print");
  let Q = A.some(J => J.startsWith("--sdk-url"));
  let Z = B || Q || !process.stdout.isTTY;
  Et0(Z);
  TS5(Z);
  wt0(!Z);
  let Y = (() => {
    if (process.env.GITHUB_ACTIONS === "true") {
      return "github-action";
    }
    if (process.env.CLAUDE_CODE_ENTRYPOINT === "sdk-ts") {
      return "sdk-typescript";
    }
    if (process.env.CLAUDE_CODE_ENTRYPOINT === "sdk-py") {
      return "sdk-python";
    }
    if (process.env.CLAUDE_CODE_ENTRYPOINT === "sdk-cli") {
      return "sdk-cli";
    }
    return "cli";
  })();
  Nt0(Y);
  let I = process.argv.findIndex(J => J === "--settings");
  if (I !== -1 && I + 1 < process.argv.length) {
    let J = process.argv[I + 1];
    if (J) {
      RS5(J);
    }
  }
  let W = GPB();
  if (W instanceof Promise) {
    await W;
  }
  process.title = "claude";
  await yS5();
}