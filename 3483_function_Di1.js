function Di1(A, B, Q) {
  let Z = po0(A, B, Q);
  let G = Xi1(A, B);
  let Y = Fi1(A, B);
  Ki1(Y, Z.options);
  let I = xo0(Z.options);
  let W;
  try {
    W = Hi1.spawnSync(Z.file, Z.args, {
      ...Z.options,
      input: I
    });
  } catch (F) {
    throw TB1({
      error: F,
      stdout: "",
      stderr: "",
      all: "",
      command: G,
      escapedCommand: Y,
      parsed: Z,
      timedOut: false,
      isCanceled: false,
      killed: false
    });
  }
  let J = SB1(Z.options, W.stdout, W.error);
  let X = SB1(Z.options, W.stderr, W.error);
  if (W.error || W.status !== 0 || W.signal !== null) {
    let F = TB1({
      stdout: J,
      stderr: X,
      error: W.error,
      signal: W.signal,
      exitCode: W.status,
      command: G,
      escapedCommand: Y,
      parsed: Z,
      timedOut: W.error && W.error.code === "ETIMEDOUT",
      isCanceled: false,
      killed: W.signal !== null
    });
    if (!Z.options.reject) {
      return F;
    }
    throw F;
  }
  return {
    command: G,
    escapedCommand: Y,
    exitCode: 0,
    stdout: J,
    stderr: X,
    failed: false,
    timedOut: false,
    isCanceled: false,
    killed: false
  };
}