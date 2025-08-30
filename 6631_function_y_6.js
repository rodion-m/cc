function y_6(A, B) {
  return !A || A.status >= 400 && A.status < 500 && B !== "/";
}