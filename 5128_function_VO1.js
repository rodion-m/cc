function VO1(A, B = 0, Q = {}) {
  if (typeof Q !== "object") {
    Q = {};
  }
  let {
    leading: Z = true,
    trailing: G = true,
    signal: Y
  } = Q;
  return iM2(A, B, {
    leading: Z,
    trailing: G,
    signal: Y,
    maxWait: B
  });
}