function P3(A, B, Q = {
  timeout: bB1 * 10 * vB1,
  preserveOutputOnError: true,
  maxBuffer: 1000000
}) {
  let {
    abortSignal: Z,
    timeout: G = bB1 * 10 * vB1,
    preserveOutputOnError: Y = true,
    cwd: I,
    env: W
  } = Q;
  return new Promise(J => {
    zi1(A, B, {
      maxBuffer: Q.maxBuffer,
      signal: Z,
      timeout: G,
      cwd: I,
      env: W,
      reject: false
    }).then(X => {
      if (X.failed) {
        if (Y) {
          let F = X.exitCode ?? 1;
          J({
            stdout: X.stdout || "",
            stderr: X.stderr || "",
            code: F,
            error: typeof X.signal === "string" ? X.signal : String(F)
          });
        } else {
          J({
            stdout: "",
            stderr: "",
            code: X.exitCode ?? 1
          });
        }
      } else {
        J({
          stdout: X.stdout,
          stderr: X.stderr,
          code: 0
        });
      }
    }).catch(X => {
      w1(X);
      J({
        stdout: "",
        stderr: "",
        code: 1
      });
    });
  });
}