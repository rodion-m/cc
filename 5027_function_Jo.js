async function Jo(A = 0) {
  let Q = ZZ();
  if (!Q?.refreshToken || !YD1(Q.expiresAt)) {
    return false;
  }
  ZZ.cache?.clear?.();
  Q = ZZ();
  if (!Q?.refreshToken || !YD1(Q.expiresAt)) {
    return false;
  }
  let Z = iB();
  M1().mkdirSync(Z);
  let Y;
  try {
    Y = await HN2.lock(Z);
  } catch (I) {
    if (I.code === "ELOCKED") {
      if (A < 5) {
        await new Promise(W => setTimeout(W, 1000 + Math.random() * 1000));
        return Jo(A + 1);
      }
      return false;
    }
    w1(I);
    return false;
  }
  try {
    ZZ.cache?.clear?.();
    Q = ZZ();
    if (!Q?.refreshToken || !YD1(Q.expiresAt)) {
      return false;
    }
    let I = await dVA(Q.refreshToken);
    z81({
      ...I,
      scopes: Q.scopes
    });
    ZZ.cache?.clear?.();
    return true;
  } catch (I) {
    w1(I instanceof Error ? I : new Error(String(I)));
    return false;
  } finally {
    await Y();
  }
}