function eS6(A) {
  let B = DV(A);
  return (B[B.length - 1] || A).trim().split(/\s+/)[0] || "";
}