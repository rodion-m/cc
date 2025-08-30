async function EN6(A, B, Q, Z = false, G, Y, I) {
  let W = Q || DN6;
  let {
    binShell: J,
    snapshotFilePath: X
  } = await p31();
  if (G) {
    J = G;
    X = undefined;
  }
  let F = Math.floor(Math.random() * 65536).toString(16).padStart(4, "0");
  let V = tr2.tmpdir();
  if (JQ() === "windows") {
    V = Ui(V);
  }
  let K = `${V}/claude-${F}-cwd`;
  let H = VM(I) ? await ar2(A) : A;
  let z = bj1(H, lK0(A));
  if (J.includes("bash") && !Z && A.includes("|") && lK0(A)) {
    z = vr2(A);
  }
  let D = [];
  if (X) {
    if (!VN6(X)) {
      x1(`Snapshot file missing, recreating: ${X}`);
      p31.cache?.clear?.();
      X = (await p31()).snapshotFilePath;
    }
    if (X) {
      let L = JQ() === "windows" ? Ui(X) : X;
      D.push(`source ${rr2.default.quote([L])}`);
    }
  }
  D.push(`eval ${z}`);
  D.push(`pwd -P >| ${K}`);
  let C = D.join(" && ");
  if (process.env.CLAUDE_CODE_SHELL_PREFIX) {
    C = FO1(process.env.CLAUDE_CODE_SHELL_PREFIX, C);
  }
  let w = Mi1();
  if (B.aborted) {
    return _r2();
  }
  try {
    let L = KN6(J, ["-c", "-l", C], {
      env: {
        ...process.env,
        SHELL: J,
        GIT_EDITOR: "true",
        CLAUDECODE: "1",
        ...{}
      },
      cwd: w,
      detached: true
    });
    let N = kr2(L, B, W, Y);
    N.result.then(async T => {
      if (T && !T.backgroundTaskId) {
        try {
          vU(FN6(K, {
            encoding: "utf8"
          }).trim(), w);
        } catch {
          J1("tengu_shell_set_cwd", {
            success: false
          });
        }
      }
    });
    return N;
  } catch (L) {
    x1(`Shell exec error: ${L instanceof Error ? L.message : String(L)}`);
    return {
      background: () => null,
      kill: () => {},
      result: Promise.resolve({
        code: 126,
        stdout: "",
        stderr: L instanceof Error ? L.message : String(L),
        interrupted: false
      })
    };
  }
}