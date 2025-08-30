(A, {
  all: B
}) => {
  if (!B || !A.stdout && !A.stderr) {
    return;
  }
  let Q = ko0.default();
  if (A.stdout) {
    Q.add(A.stdout);
  }
  if (A.stderr) {
    Q.add(A.stderr);
  }
  return Q;
}