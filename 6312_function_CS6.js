function CS6(A, B, Q, Z) {
  let G = {
    id: A,
    command: B,
    status: "running",
    startTime: Date.now(),
    shellCommand: Q,
    completionStatusSentInAttachment: false,
    stdout: "",
    stderr: ""
  };
  x1(`BackgroundShell ${A} created for command: ${B}`);
  let Y = () => {
    if (G.status === "running") {
      z1B(G);
      D1B(G);
    }
  };
  G.unregisterCleanup = FM(Y);
  let I = Q.background(A);
  if (!I) {
    G.status = "failed";
    G.result = {
      code: 1,
      interrupted: false
    };
  } else {
    I.stdoutStream.on("data", W => {
      G.stdout += W.toString();
    });
    I.stderrStream.on("data", W => {
      G.stderr += W.toString();
    });
    Q.result.then(W => {
      if (G.status === "killed") {
        return;
      }
      if (W.code === 0) {
        G.status = "completed";
      } else {
        G.status = "failed";
      }
      G.result = {
        code: W.code,
        interrupted: W.interrupted
      };
      x1(`BackgroundShell ${A} completed with code ${W.code} (interrupted: ${W.interrupted})`);
      Z(W);
    });
  }
  return G;
}