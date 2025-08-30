function uI0(A, B, Q) {
  let Z = P16(A, Q);
  let G = [];
  let Y = 0;
  let I = "";
  let W = false;
  for (let J of Z) {
    if (Q !== undefined && Y >= Q) {
      break;
    }
    if (J.type === "ansi") {
      G.push(J);
      if (W) {
        I += J.code;
      }
    } else {
      if (!W && Y >= B) {
        W = true;
        G = TT2(G);
        I = G.map(({
          code: X
        }) => X).join("");
      }
      if (W) {
        I += J.value;
      }
      Y += J.isFullWidth ? 2 : J.value.length;
    }
  }
  I += S16(G);
  return I;
}