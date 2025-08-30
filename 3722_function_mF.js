(A, B, Q = {}) => {
  VQ1(B);
  if (!Q.nocomment && B.charAt(0) === "#") {
    return false;
  }
  return new FC(B, Q).match(A);
}