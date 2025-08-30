(A, B) => {
  let Q = z06(B);
  let Z = {
    stdout: process.stdout,
    stdin: process.stdin,
    stderr: process.stderr,
    debug: false,
    exitOnCtrlC: true,
    patchConsole: true,
    theme: Q.theme ?? V0().theme,
    ...Q
  };
  let G = D06(Z.stdout, () => new yR1(Z));
  G.render(A);
  return {
    rerender: G.render,
    unmount() {
      G.unmount();
    },
    waitUntilExit: G.waitUntilExit,
    cleanup: () => Uu.delete(Z.stdout),
    clear: G.clear
  };
}