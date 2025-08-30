({
  stdout: A,
  stderr: B,
  all: Q,
  error: Z,
  signal: G,
  exitCode: Y,
  command: I,
  escapedCommand: W,
  timedOut: J,
  isCanceled: X,
  killed: F,
  parsed: {
    options: {
      timeout: V,
      cwd: K = tvQ.cwd()
    }
  }
}) => {
  Y = Y === null ? undefined : Y;
  G = G === null ? undefined : G;
  let H = G === undefined ? undefined : Fo0[G].description;
  let z = Z && Z.code;
  let C = `Command ${evQ({
    timedOut: J,
    timeout: V,
    errorCode: z,
    signal: G,
    signalDescription: H,
    exitCode: Y,
    isCanceled: X
  })}: ${I}`;
  let w = Object.prototype.toString.call(Z) === "[object Error]";
  let L = w ? `${C}
${Z.message}` : C;
  let N = [L, B, A].filter(Boolean).join(`
`);
  if (w) {
    Z.originalMessage = Z.message;
    Z.message = N;
  } else {
    Z = new Error(N);
  }
  Z.shortMessage = L;
  Z.command = I;
  Z.escapedCommand = W;
  Z.exitCode = Y;
  Z.signal = G;
  Z.signalDescription = H;
  Z.stdout = A;
  Z.stderr = B;
  Z.cwd = K;
  if (Q !== undefined) {
    Z.all = Q;
  }
  if ("bufferedData" in Z) {
    delete Z.bufferedData;
  }
  Z.failed = true;
  Z.timedOut = Boolean(J);
  Z.isCanceled = X;
  Z.killed = F && !J;
  return Z;
}