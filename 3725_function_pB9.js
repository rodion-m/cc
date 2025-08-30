A => {
  A = A.toLowerCase();
  return B => !B.startsWith(".") && B.toLowerCase().endsWith(A);
}