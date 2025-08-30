function xk1(A) {
  return A.some(B => B.type === "connected" && B.name === "ide");
}