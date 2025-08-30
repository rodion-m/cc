function Ub1(A) {
  if (A instanceof Error) {
    let B = new Error(p11(A.message));
    if (A.stack) {
      B.stack = p11(A.stack);
    }
    w1(B);
  } else {
    let B = p11(String(A));
    w1(new Error(B));
  }
}