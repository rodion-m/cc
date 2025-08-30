function R_6(A, B, Q) {
  Q.set("client_id", A);
  if (B) {
    Q.set("client_secret", B);
  }
}