function kT2(A) {
  let B = "";
  for (let Q = 0; Q < A.length; Q++) {
    let Z = A[Q];
    if (Q === 0) {
      B += B71(Z.styles);
    } else {
      B += B71(UR1(A[Q - 1].styles, Z.styles));
    }
    B += Z.value;
    if (Q === A.length - 1) {
      B += B71(UR1(Z.styles, []));
    }
  }
  return B;
}