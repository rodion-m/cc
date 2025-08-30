(A, B) => {
  if (A.kill()) {
    B.isCanceled = true;
  }
}