(A, B, Q) => {
  let Z = [];
  A = [...A];
  for (let G of A) {
    let Y = G;
    if (G.includes(";")) {
      G = G.split(";")[0][0] + "0";
    }
    let I = wZ.codes.get(Number.parseInt(G, 10));
    if (I) {
      let W = A.indexOf(I.toString());
      if (W === -1) {
        Z.push(nO1(B ? I : Y));
      } else {
        A.splice(W, 1);
      }
    } else if (B) {
      Z.push(nO1(0));
      break;
    } else {
      Z.push(nO1(Y));
    }
  }
  if (B) {
    Z = Z.filter((G, Y) => Z.indexOf(G) === Y);
    if (Q !== undefined) {
      let G = nO1(wZ.codes.get(Number.parseInt(Q, 10)));
      Z = Z.reduce((Y, I) => I === G ? [I, ...Y] : [...Y, I], []);
    }
  }
  return Z.join("");
}