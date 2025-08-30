function Tm1(A, B, Q, Z, G) {
  if (P0.isFunction(Z)) {
    return Z.call(this, B, Q);
  }
  if (G) {
    B = Q;
  }
  if (!P0.isString(B)) {
    return;
  }
  if (P0.isString(Z)) {
    return B.indexOf(Z) !== -1;
  }
  if (P0.isRegExp(Z)) {
    return Z.test(B);
  }
}