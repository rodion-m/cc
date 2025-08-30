A => {
  let B = new Headers();
  let Q = new Set();
  for (let Z of A) {
    let G = new Set();
    for (let [Y, I] of OK6(Z)) {
      let W = Y.toLowerCase();
      if (!G.has(W)) {
        B.delete(Y);
        G.add(W);
      }
      if (I === null) {
        B.delete(Y);
        Q.add(W);
      } else {
        B.append(Y, I);
        Q.delete(W);
      }
    }
  }
  return {
    [mc2]: true,
    values: B,
    nulls: Q
  };
}