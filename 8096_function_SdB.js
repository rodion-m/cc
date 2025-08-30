function SdB(A) {
  let B = null;
  let Q = null;
  let Z = null;
  let G = 1;
  let Y = null;
  if (UO(A) || vS(A)) {
    Z = A;
    B = qdB(A);
    Q = ST0(A);
  } else {
    if (!wdB.call(A, "name")) {
      throw new Error(tO5("name"));
    }
    let I = A.name;
    Z = I;
    if (wdB.call(A, "weight")) {
      G = A.weight;
      if (G <= 0) {
        throw new Error(eO5(I));
      }
    }
    B = qdB(I);
    Q = ST0(I);
    Y = A.getFn;
  }
  return {
    path: B,
    id: Q,
    weight: G,
    src: Z,
    getFn: Y
  };
}