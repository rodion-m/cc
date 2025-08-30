function PC0(A) {
  if (!ve(o2()) || A.status !== 429) {
    return;
  }
  try {
    let B = {
      ...Hm
    };
    if (A.headers) {
      let Q = wC0(A.headers);
      B = aQB(Q);
    }
    B.status = "rejected";
    if (!AX1(Hm, B)) {
      yC0(B);
    }
  } catch (B) {
    w1(B);
  }
}