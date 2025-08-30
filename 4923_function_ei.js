function ei(A, B = {}) {
  let {
    now: Q = new Date(),
    ...Z
  } = B;
  if (A > Q) {
    return WD1(A, {
      ...Z,
      now: Q
    });
  }
  return WD1(A, {
    ...Z,
    numeric: "always",
    now: Q
  });
}