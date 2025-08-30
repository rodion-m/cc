async function uZ1(A) {
  let B = [];
  try {
    let Q = process.env.CLAUDE_CODE_SSE_PORT;
    let Z = Q ? parseInt(Q) : null;
    let G = KQ();
    let Y = _k1();
    for (let I of Y) {
      let W = WBB(I);
      if (!W) {
        continue;
      }
      if (JQ() !== "wsl" && sI() && (!W.pid || !p_6(W.pid))) {
        continue;
      }
      let J = false;
      if (process.env.CLAUDE_CODE_IDE_SKIP_VALID_CHECK === "true") {
        J = true;
      } else if (W.port === Z) {
        J = true;
      } else {
        J = W.workspaceFolders.some(K => {
          if (!K) {
            return false;
          }
          let H = K;
          if (JQ() === "wsl" && W.runningInWindows && process.env.WSL_DISTRO_NAME) {
            if (!ZBB(K, process.env.WSL_DISTRO_NAME)) {
              return false;
            }
            let D = Te(H);
            if (G === D || G.startsWith(D + yk1)) {
              return true;
            }
            H = new Oe(process.env.WSL_DISTRO_NAME).toLocalPath(K);
          }
          let z = Te(H);
          if (JQ() === "windows") {
            let D = G.replace(/^[a-zA-Z]:/, w => w.toUpperCase());
            let C = z.replace(/^[a-zA-Z]:/, w => w.toUpperCase());
            return D === C || D.startsWith(C + yk1);
          }
          return G === z || G.startsWith(z + yk1);
        });
      }
      if (!J && !A) {
        continue;
      }
      let X = W.ideName ?? (sI() ? wM(dA.terminal) : "IDE");
      let F = await CBB(W.runningInWindows, W.port);
      let V;
      if (W.useWebSocket) {
        V = `ws://${F}:${W.port}`;
      } else {
        V = `http://${F}:${W.port}/sse`;
      }
      B.push({
        url: V,
        name: X,
        workspaceFolders: W.workspaceFolders,
        port: W.port,
        isValid: J,
        authToken: W.authToken,
        ideRunningInWindows: W.runningInWindows
      });
    }
    if (!A && Z) {
      let I = B.filter(W => W.isValid && W.port === Z);
      if (I.length === 1) {
        return I;
      }
    }
  } catch (Q) {
    w1(Q);
  }
  return B;
}