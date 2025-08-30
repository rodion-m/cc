function Fo(A, B) {
  if (B) {
    let Q = V0();
    return A in Q && Array.isArray(Q[A]);
  } else {
    let Q = AP[A];
    return A in AP && Array.isArray(Q);
  }
}