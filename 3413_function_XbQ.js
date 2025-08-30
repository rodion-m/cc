(A, B, Q) => {
  A.kill(B);
  Q(Object.assign(new Error("Timed out"), {
    timedOut: true,
    signal: B
  }));
}