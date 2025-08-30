(A, B, Q = {}) => {
  if (typeof A !== "string") {
    throw new TypeError("Source code is missing.");
  }
  if (!B || B < 1) {
    throw new TypeError("Line number must start from `1`.");
  }
  let G = JP2(A).split(/\r?\n/);
  if (B > G.length) {
    return;
  }
  return s16(B, Q.around ?? 3).filter(Y => G[Y - 1] !== undefined).map(Y => ({
    line: Y,
    value: G[Y - 1]
  }));
}