function zo2(A, B, Q, Z, G) {
  if (A.length < 2 || A.length > 3) {
    throw new Error(`Wrong number of arguments to \`#${Q}\` predicate. Expected 1 or 2. Got ${A.length - 1}.`);
  }
  if (!A.every(QH0)) {
    throw new Error(`Arguments to \`#${Q}\` predicate must be strings.".`);
  }
  let Y = Q === "is?" ? Z : G;
  if (!Y[B]) {
    Y[B] = {};
  }
  Y[B][A[1].value] = A[2]?.value ?? null;
}