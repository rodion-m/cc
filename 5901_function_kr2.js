function kr2(A, B, Q, Z) {
  let G = "running";
  let Y;
  let I = jr2(A.stdout);
  let W = jr2(A.stderr);
  if (Z) {
    let K = new c31(10);
    let H = 0;
    let z = D => {
      let w = D.toString().split(`
`).filter(N => N.trim());
      K.addAll(w);
      H += w.length;
      let L = K.getRecent(5);
      if (L.length > 0) {
        Z(L.join(`
`), H);
      }
    };
    A.stdout.on("data", z);
    A.stderr.on("data", z);
  }
  let J = K => {
    G = "killed";
    if (A.pid) {
      yr2.default(A.pid, "SIGKILL");
    }
  };
  let X = null;
  let F;
  let V = new Promise(K => {
    let H = () => J();
    F = () => {
      if (X) {
        clearTimeout(X);
        X = null;
      }
      B.removeEventListener("abort", H);
    };
    B.addEventListener("abort", H, {
      once: true
    });
    new Promise(z => {
      let D = J;
      J = C => {
        D();
        z(C || Pr2);
      };
      X = setTimeout(() => {
        J(Sr2);
      }, Q);
      A.on("close", (C, w) => {
        z(C ?? (w === "SIGTERM" ? 144 : 1));
      });
      A.on("error", () => z(1));
    }).then(z => {
      F();
      if (G === "running") {
        G = "completed";
      }
      let D = {
        code: z,
        stdout: I.get(),
        stderr: W.get(),
        interrupted: z === Pr2,
        backgroundTaskId: Y
      };
      if (z === Sr2) {
        D.stderr = [`Command timed out after ${$h(Q)}`, D.stderr].filter(Boolean).join(" ");
      }
      K(D);
    });
  });
  return {
    background: K => {
      if (G === "running") {
        Y = K;
        G = "backgrounded";
        F();
        return {
          stdoutStream: I.asStream(),
          stderrStream: W.asStream()
        };
      } else {
        return null;
      }
    },
    kill: () => J(),
    result: V
  };
}