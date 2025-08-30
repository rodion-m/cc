(A, B) => {
  if (typeof B !== "string") {
    B = String(B);
  }
  A.nodeValue = B;
  tO1(A);
}