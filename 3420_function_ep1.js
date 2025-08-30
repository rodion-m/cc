(A, B, Q) => {
  if (typeof Q === "string") {
    A[B].pipe(FbQ(Q));
    return A;
  }
  if (tp1(Q)) {
    A[B].pipe(Q);
    return A;
  }
  if (!KbQ(Q)) {
    throw new TypeError("The second argument must be a string, a stream or an Execa child process.");
  }
  if (!tp1(Q.stdin)) {
    throw new TypeError("The target child process's stdin must be available.");
  }
  A[B].pipe(Q.stdin);
  return Q;
}