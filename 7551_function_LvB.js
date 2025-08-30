function LvB({
  shell: A,
  onDone: B,
  onKillShell: Q
}) {
  let [Z, G] = EI1.useState(0);
  let [Y, I] = EI1.useState({
    stdout: "",
    stderr: "",
    stdoutLines: 0,
    stderrLines: 0
  });
  s0((F, V) => {
    if (V.escape || V.return || F === " ") {
      B();
    } else if (F === "k" && A.status === "running" && Q) {
      Q();
    }
  });
  let W = I2();
  let J = F => {
    let V = Math.floor((Date.now() - F) / 1000);
    let K = Math.floor(V / 3600);
    let H = Math.floor((V - K * 3600) / 60);
    let z = V - K * 3600 - H * 60;
    return `${K > 0 ? `${K}h ` : ""}${H > 0 || K > 0 ? `${H}m ` : ""}${z}s`;
  };
  EI1.useEffect(() => {
    let F = $y1(A.id);
    let V = (L, N, T = 10) => {
      if (!N) {
        return L;
      }
      let M = L.split(`
`);
      let P = N.split(`
`);
      return [...M, ...P].slice(-T).join(`
`);
    };
    let K = V(Y.stdout, F.stdout);
    let H = V(Y.stderr, F.stderr);
    let {
      totalLines: z,
      truncatedContent: D
    } = KM(K);
    let {
      totalLines: C,
      truncatedContent: w
    } = KM(H);
    I({
      stdout: D,
      stderr: w,
      stdoutLines: z,
      stderrLines: C
    });
    if (A.status === "running") {
      let L = setTimeout(() => {
        G(N => N + 1);
      }, 1000);
      return () => clearTimeout(L);
    }
  }, [A.id, A.status, Z, Y.stdout, Y.stderr]);
  let X = A.command.length > 70 ? A.command.substring(0, 67) + "..." : A.command;
  return h5.default.createElement(k, {
    width: "100%",
    flexDirection: "column"
  }, h5.default.createElement(k, {
    width: "100%"
  }, h5.default.createElement(k, {
    borderStyle: "round",
    borderColor: "permission",
    flexDirection: "column",
    marginTop: 1,
    paddingLeft: 1,
    paddingRight: 1,
    width: "100%"
  }, h5.default.createElement(k, null, h5.default.createElement(O, {
    color: "permission",
    bold: true
  }, "Bash Details")), h5.default.createElement(k, {
    flexDirection: "column",
    marginY: 1
  }, h5.default.createElement(O, null, h5.default.createElement(O, {
    bold: true
  }, "Status:"), " ", A.status === "running" ? h5.default.createElement(O, {
    color: "permission"
  }, A.status, A.result?.code !== undefined && ` (exit code: ${A.result.code})`) : A.status === "completed" ? h5.default.createElement(O, {
    color: "success"
  }, A.status, A.result?.code !== undefined && ` (exit code: ${A.result.code})`) : h5.default.createElement(O, {
    color: "error"
  }, A.status, A.result?.code !== undefined && ` (exit code: ${A.result.code})`)), h5.default.createElement(O, null, h5.default.createElement(O, {
    bold: true
  }, "Runtime:"), " ", J(A.startTime)), h5.default.createElement(O, {
    wrap: "truncate-end"
  }, h5.default.createElement(O, {
    bold: true
  }, "Command:"), " ", X)), h5.default.createElement(k, {
    flexDirection: "column",
    marginY: 1
  }, h5.default.createElement(O, {
    bold: true
  }, "STDOUT:"), Y.stdout ? h5.default.createElement(h5.default.Fragment, null, h5.default.createElement(k, {
    borderStyle: "round",
    borderColor: "secondaryBorder",
    paddingX: 1,
    flexDirection: "column",
    height: 12
  }, Y.stdout.split(`
`).slice(-10).map((F, V) => h5.default.createElement(O, {
    key: V,
    wrap: "truncate-end"
  }, F))), h5.default.createElement(O, {
    dimColor: true,
    italic: true
  }, Y.stdoutLines > 10 ? `Showing last 10 lines of ${Y.stdoutLines} total lines` : `Showing ${Y.stdoutLines} lines`)) : h5.default.createElement(O, {
    dimColor: true
  }, "No stdout output available")), Y.stderr && h5.default.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, h5.default.createElement(O, {
    bold: true,
    color: "error"
  }, "STDERR:"), h5.default.createElement(k, {
    borderStyle: "round",
    borderColor: "error",
    paddingX: 1,
    flexDirection: "column",
    height: 3
  }, Y.stderr.split(`
`).slice(-1).map((F, V) => h5.default.createElement(O, {
    key: V,
    color: "error",
    wrap: "truncate-end"
  }, F))), h5.default.createElement(O, {
    dimColor: true,
    italic: true,
    color: "error"
  }, Y.stderrLines > 1 ? `Showing last line of ${Y.stderrLines} total lines` : `Showing ${Y.stderrLines} line`)))), h5.default.createElement(k, {
    marginLeft: 2
  }, W.pending ? h5.default.createElement(O, {
    dimColor: true
  }, "Press ", W.keyName, " again to exit") : h5.default.createElement(O, {
    dimColor: true
  }, "Press Esc/Enter/Space to close", A.status === "running" && Q ? h5.default.createElement(O, null, " · k to kill shell") : null)));
}