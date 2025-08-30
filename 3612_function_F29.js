(A, B = {}) => {
  if (B.level && (!Number.isInteger(B.level) || !(B.level >= 0) || !(B.level <= 3))) {
    throw new Error("The `level` option should be an integer from 0 to 3");
  }
  let Q = _6A ? _6A.level : 0;
  A.level = B.level === undefined ? Q : B.level;
}