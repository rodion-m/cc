(A, B, Q = {}) => {
  let Z = lo0.default._parse(A, B, Q);
  A = Z.command;
  B = Z.args;
  Q = Z.options;
  Q = {
    maxBuffer: rbQ,
    buffer: true,
    stripFinalNewline: true,
    extendEnv: true,
    preferLocal: false,
    localDir: Q.cwd || LK1.cwd(),
    execPath: LK1.execPath,
    encoding: "utf8",
    reject: true,
    cleanup: true,
    all: false,
    windowsHide: true,
    verbose: do0,
    ...Q
  };
  Q.env = obQ(Q);
  Q.stdio = Vo0(Q);
  if (LK1.platform === "win32" && sbQ.basename(A, ".exe") === "cmd") {
    B.unshift("/q");
  }
  return {
    file: A,
    args: B,
    options: Q,
    parsed: Z
  };
}