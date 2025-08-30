function zi1(A, B, Q) {
  let Z = po0(A, B, Q);
  let G = Xi1(A, B);
  let Y = Fi1(A, B);
  Ki1(Y, Z.options);
  Eo0(Z.options);
  let I;
  try {
    I = Hi1.spawn(Z.file, Z.args, Z.options);
  } catch (H) {
    let z = new Hi1.ChildProcess();
    let D = Promise.reject(TB1({
      error: H,
      stdout: "",
      stderr: "",
      all: "",
      command: G,
      escapedCommand: Y,
      parsed: Z,
      timedOut: false,
      isCanceled: false,
      killed: false
    }));
    Ji1(z, D);
    return z;
  }
  let W = ho0(I);
  let J = Uo0(I, Z.options, W);
  let X = $o0(I, Z.options, J);
  let F = {
    isCanceled: false
  };
  I.kill = Do0.bind(null, I.kill.bind(I));
  I.cancel = Co0.bind(null, I, F);
  let K = Io0(async () => {
    let [{
      error: H,
      exitCode: z,
      signal: D,
      timedOut: C
    }, w, L, N] = await fo0(I, Z.options, X);
    let T = SB1(Z.options, w);
    let M = SB1(Z.options, L);
    let P = SB1(Z.options, N);
    if (H || z !== 0 || D !== null) {
      let _ = TB1({
        error: H,
        exitCode: z,
        signal: D,
        stdout: T,
        stderr: M,
        all: P,
        command: G,
        escapedCommand: Y,
        parsed: Z,
        timedOut: C,
        isCanceled: F.isCanceled || (Z.options.signal ? Z.options.signal.aborted : false),
        killed: I.killed
      });
      if (!Z.options.reject) {
        return _;
      }
      throw _;
    }
    return {
      command: G,
      escapedCommand: Y,
      exitCode: 0,
      stdout: T,
      stderr: M,
      all: P,
      failed: false,
      timedOut: false,
      isCanceled: false,
      killed: false
    };
  });
  vo0(I, Z.options);
  I.all = bo0(I, Z.options);
  wo0(I);
  Ji1(I, K);
  return I;
}