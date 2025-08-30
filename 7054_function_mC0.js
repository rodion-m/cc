async function mC0(A, B, Q) {
  if (Q.aborted) {
    return {
      stdout: "",
      stderr: "Operation cancelled",
      status: 1,
      aborted: true
    };
  }
  let Z = KQ();
  let G = process.env.CLAUDE_CODE_SHELL_PREFIX ? FO1(process.env.CLAUDE_CODE_SHELL_PREFIX, A) : A;
  let Y = tb6(G, [], {
    env: {
      ...process.env,
      CLAUDE_PROJECT_DIR: Z
    },
    cwd: BA(),
    shell: true,
    signal: Q
  });
  let I = "";
  let W = "";
  Y.stdout.setEncoding("utf8");
  Y.stderr.setEncoding("utf8");
  Y.stdout.on("data", V => {
    I += V;
  });
  Y.stderr.on("data", V => {
    W += V;
  });
  let J = new Promise((V, K) => {
    Y.stdin.on("error", K);
    Y.stdin.write(B, "utf8");
    Y.stdin.end();
    V();
  });
  let X = new Promise((V, K) => {
    Y.on("error", K);
  });
  let F = new Promise(V => {
    Y.on("close", K => {
      V({
        stdout: I,
        stderr: W,
        status: K ?? 1,
        aborted: Q.aborted
      });
    });
  });
  try {
    await Promise.race([J, X]);
    return await Promise.race([F, X]);
  } catch (V) {
    let K = V;
    if (K.code === "EPIPE") {
      x1("EPIPE error while writing to hook stdin (hook command likely closed early)");
      return {
        stdout: "",
        stderr: "Hook command closed stdin before hook input was fully written (EPIPE)",
        status: 1
      };
    } else if (K.code === "ABORT_ERR") {
      return {
        stdout: "",
        stderr: "Hook cancelled",
        status: 1,
        aborted: true
      };
    } else {
      return {
        stdout: "",
        stderr: `Error occurred while executing hook command: ${V instanceof Error ? V.message : String(V)}`,
        status: 1
      };
    }
  }
}