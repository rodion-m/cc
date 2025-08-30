function tT0(A, B) {
  try {
    let Q = Y9B(A);
    if (Q[Q.length - 1]?.type === "user") {
      Q.push(sU({
        content: AG1
      }));
    }
    let G = new Map();
    for (let Y of Q) {
      HT5(B, G, Y);
    }
    return Q;
  } catch (Q) {
    w1(Q);
    throw Q;
  }
}