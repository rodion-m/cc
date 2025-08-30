async function wvB(A, B, Q = 0) {
  let Z = y01();
  let G = M1();
  let Y = RU5(A);
  let I = MH(Z.locks, `${Y}.lock`);
  if (!G.existsSync(Z.locks)) {
    G.mkdirSync(Z.locks);
  }
  let W = null;
  try {
    try {
      W = await $vB.default.lock(A, {
        stale: 60000,
        retries: {
          retries: Q,
          minTimeout: Q > 0 ? 1000 : 100,
          maxTimeout: Q > 0 ? 5000 : 500
        },
        lockfilePath: I
      });
    } catch (J) {
      w1(J instanceof Error ? J : new Error(String(J)));
      zA(`Failed to acquire lock for ${Y}: ${J}`);
      return false;
    }
    try {
      await B();
      return true;
    } catch (J) {
      w1(J instanceof Error ? J : new Error(String(J)));
      zA(`Install operation failed: ${J}`);
      throw J;
    }
  } finally {
    if (W) {
      await W();
    }
  }
}