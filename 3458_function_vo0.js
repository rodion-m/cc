(A, B) => {
  let Q = vbQ(B);
  if (Q === undefined) {
    return;
  }
  if (UK1(Q)) {
    Q.pipe(A.stdin);
  } else {
    A.stdin.end(Q);
  }
}