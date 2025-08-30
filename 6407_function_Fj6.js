async function* Fj6({
  input: A,
  abortController: B,
  setToolJSX: Q,
  networkSandboxConfig: Z
}) {
  let {
    command: G,
    timeout: Y,
    shellExecutable: I,
    run_in_background: W
  } = A;
  let J = Y || xj1();
  let X = er2();
  let F = "";
  let V = 0;
  let K = false;
  let H;
  let z = (T, M) => {
    F = T;
    V = M;
  };
  let D = await X(G, B.signal, J, A.sandbox || false, I, z, Z);
  let C;
  if (Q) {
    C = () => {
      H = Bz0(G, D);
      K = true;
      if (Q) {
        Q(null);
      }
      let T = u1B(G);
      J1("tengu_bash_command_backgrounded", {
        command_type: T
      });
    };
  }
  let w = D.result;
  if (W === true && Jj6(G)) {
    H = Bz0(G, D);
    let T = u1B(G);
    J1("tengu_bash_command_auto_backgrounded", {
      command_type: T
    });
    return {
      stdout: "",
      stderr: "",
      code: 0,
      interrupted: false,
      backgroundTaskId: H
    };
  }
  let L = Date.now();
  let N = L + g1B;
  while (true) {
    let T = Date.now();
    let M = Math.max(0, N - T);
    let P = await Promise.race([w, new Promise(j => setTimeout(() => j(null), M))]);
    if (P !== null) {
      return P;
    }
    if (K && H) {
      return {
        stdout: "",
        stderr: "",
        code: 0,
        interrupted: false,
        backgroundTaskId: H
      };
    }
    let _ = Date.now() - L;
    let b = Math.floor(_ / 1000);
    if (C && !K && b >= g1B / 1000 && Q) {
      Q({
        jsx: g3.createElement(Ij6, {
          onBackground: C
        }),
        shouldHidePromptInput: false,
        shouldContinueAnimation: true,
        showSpinner: true
      });
    }
    yield {
      type: "progress",
      output: F,
      elapsedTimeSeconds: b,
      totalLines: V
    };
    N = Date.now() + Qj6;
  }
}