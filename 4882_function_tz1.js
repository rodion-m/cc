function tz1(A) {
  let B = M1();
  try {
    let Q = Po1(A);
    let Z = Ro1(A, To1(A));
    if (!B.existsSync(Q)) {
      return;
    }
    let I = B.readdirSync(Q).filter(W => Ro1(W.name, To1(W.name)) === Z && si(Q, W.name) !== A)[0];
    if (I) {
      return I.name;
    }
    return;
  } catch (Q) {
    w1(Q);
    return;
  }
}