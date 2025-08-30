function Sm1(A, B) {
  if (B) {
    return A.replace(/\/?\/$/, "") + "/" + B.replace(/^\/+/, "");
  } else {
    return A;
  }
}