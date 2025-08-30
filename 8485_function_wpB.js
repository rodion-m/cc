async function wpB() {
  x1("selectAndResumeTeleportTask: Starting teleport flow...");
  return new Promise(A => {
    let {
      unmount: B
    } = K5(yW1.default.createElement(h7, null, yW1.default.createElement(CpB, {
      onComplete: Q => {
        B();
        A(Q);
      },
      onCancel: () => {
        B();
        A(null);
      },
      onError: (Q, Z) => {
        process.stderr.write(Z || `Error: ${Q}
`);
        B();
        A(null);
      },
      source: "cliArg"
    })), {
      exitOnCtrlC: false
    });
  });
}