function FR5(A) {
  let B = {};
  for (let Q = 0, Z = A.length; Q < Z; Q += 1) {
    let G = A.charAt(Q);
    B[G] = (B[G] || 0) | 1 << Z - Q - 1;
  }
  return B;
}