function Do2(A, B, Q) {
  if (A.length < 2 || A.length > 3) {
    throw new Error(`Wrong number of arguments to \`#set!\` predicate. Expected 1 or 2. Got ${A.length - 1}.`);
  }
  if (!A.every(QH0)) {
    throw new Error("Arguments to `#set!` predicate must be strings.\".");
  }
  if (!Q[B]) {
    Q[B] = {};
  }
  Q[B][A[1].value] = A[2]?.value ?? null;
}