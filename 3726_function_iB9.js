A => {
  A = A.toLowerCase();
  return B => B.toLowerCase().endsWith(A);
}