Sh0 => {
  Object.defineProperty(Sh0, "__esModule", {
    value: true
  });
  function Ph0(A, B = false) {
    return !B && (!A || !!A.startsWith("/") || !!A.match(/^[A-Z]:/) || !!A.startsWith(".") || !!A.match(/^[a-zA-Z]([a-zA-Z0-9.\-+])*:\/\//)) && A !== undefined && !A.includes("node_modules/");
  }
  function S7Q(A) {
    let B = /^\s*[-]{4,}$/;
    let Q = /at (?:async )?(?:(.+?)\s+\()?(?:(.+):(\d+):(\d+)?|([^)]+))\)?/;
    return Z => {
      let G = Z.match(Q);
      if (G) {
        let Y;
        let I;
        let W;
        let J;
        let X;
        if (G[1]) {
          W = G[1];
          let K = W.lastIndexOf(".");
          if (W[K - 1] === ".") {
            K--;
          }
          if (K > 0) {
            Y = W.slice(0, K);
            I = W.slice(K + 1);
            let H = Y.indexOf(".Module");
            if (H > 0) {
              W = W.slice(H + 1);
              Y = Y.slice(0, H);
            }
          }
          J = undefined;
        }
        if (I) {
          J = Y;
          X = I;
        }
        if (I === "<anonymous>") {
          X = undefined;
          W = undefined;
        }
        if (W === undefined) {
          X = X || "<anonymous>";
          W = J ? `${J}.${X}` : X;
        }
        let F = G[2] && G[2].startsWith("file://") ? G[2].slice(7) : G[2];
        let V = G[5] === "native";
        if (F && F.match(/\/[A-Z]:/)) {
          F = F.slice(1);
        }
        if (!F && G[5] && !V) {
          F = G[5];
        }
        return {
          filename: F,
          module: A ? A(F) : undefined,
          function: W,
          lineno: parseInt(G[3], 10) || undefined,
          colno: parseInt(G[4], 10) || undefined,
          in_app: Ph0(F, V)
        };
      }
      if (Z.match(B)) {
        return {
          filename: Z
        };
      }
      return;
    };
  }
  Sh0.filenameIsInApp = Ph0;
  Sh0.node = S7Q;
}