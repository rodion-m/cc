(A, B) => {
  if (A instanceof Set) {
    A.forEach(B);
  } else {
    B(A);
  }
}