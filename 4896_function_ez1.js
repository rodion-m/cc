function ez1(A, B) {
  if (A.startsWith("~/")) {
    return si(_VA(), A.substring(2));
  } else if (J91(A)) {
    return A;
  } else {
    let Q = A.startsWith("./") ? A : `./${A}`;
    return X91(Po1(B), Q);
  }
}