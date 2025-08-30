function a7(A, B, Q = bB1 * 10 * vB1) {
  let Z;
  if (B === undefined) {
    Z = {};
  } else if (B instanceof AbortSignal) {
    Z = {
      abortSignal: B,
      timeout: Q
    };
  } else {
    Z = B;
  }
  let {
    abortSignal: G,
    timeout: Y = bB1 * 10 * vB1
  } = Z;
  G?.throwIfAborted();
  try {
    let I = Di1(A, {
      env: process.env,
      maxBuffer: 1000000,
      timeout: Y,
      cwd: BA(),
      stdio: ["ignore", "pipe", "pipe"],
      shell: true,
      reject: false
    });
    if (!I.stdout) {
      return null;
    }
    return I.stdout.trim() || null;
  } catch {
    return null;
  }
}