A => B => {
  let Q = A[B];
  if (Q instanceof Set) {
    Q.clear();
  } else {
    delete A[B];
  }
}