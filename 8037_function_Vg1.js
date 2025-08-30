function Vg1(A) {
  if (A.length === 0) {
    return "";
  }
  let B = A.map(Q => {
    let Z = Q.split("/").pop() || Q;
    return o1.bold(Z) + Kg1.sep;
  });
  if (B.length === 1) {
    return B[0];
  }
  if (B.length === 2) {
    return `${B[0]} and ${B[1]}`;
  }
  return `${B[0]}, ${B[1]} and ${A.length - 2} more`;
}