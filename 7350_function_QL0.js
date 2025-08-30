function QL0(A, B, Q) {
  return {
    r: Math.round(A.r + (B.r - A.r) * Q),
    g: Math.round(A.g + (B.g - A.g) * Q),
    b: Math.round(A.b + (B.b - A.b) * Q)
  };
}