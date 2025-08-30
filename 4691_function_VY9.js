(A, B) => {
  let Q = 0;
  for (; Q < A.length && Q < B.length; Q++) {
    if (A[Q] !== B[Q]) {
      break;
    }
  }
  return [(A.length - Q).toString(), ...B.slice(Q)].join("/");
}