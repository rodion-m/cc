function nPB(A) {
  let B = A.split(`
`)[0] || "";
  if (B.length <= 60 && B.length > 5) {
    return B;
  }
  let Q = B.slice(0, 60);
  if (B.length > 60) {
    let Z = Q.lastIndexOf(" ");
    if (Z > 30) {
      Q = Q.slice(0, Z);
    }
    Q += "...";
  }
  if (Q.length < 10) {
    return "Bug Report";
  } else {
    return Q;
  }
}