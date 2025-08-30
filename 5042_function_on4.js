function on4(A, B) {
  if (Fo(A, B)) {
    return false;
  }
  if (B) {
    let Q = V0();
    return A in Q && typeof Q[A] === "object";
  } else {
    let Q = AP[A];
    return A in AP && typeof Q === "object";
  }
}