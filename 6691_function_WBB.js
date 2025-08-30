function WBB(A) {
  try {
    let B = M1().readFileSync(A, {
      encoding: "utf-8"
    });
    let Q = [];
    let Z;
    let G;
    let Y = false;
    let I = false;
    let W;
    try {
      let F = JSON.parse(B);
      if (F.workspaceFolders) {
        Q = F.workspaceFolders;
      }
      Z = F.pid;
      G = F.ideName;
      Y = F.transport === "ws";
      I = F.runningInWindows === true;
      W = F.authToken;
    } catch (F) {
      Q = B.split(`
`).map(V => V.trim());
    }
    let J = A.split(yk1).pop();
    if (!J) {
      return null;
    }
    let X = J.replace(".lock", "");
    return {
      workspaceFolders: Q,
      port: parseInt(X),
      pid: Z,
      ideName: G,
      useWebSocket: Y,
      runningInWindows: I,
      authToken: W
    };
  } catch (B) {
    w1(B);
    return null;
  }
}