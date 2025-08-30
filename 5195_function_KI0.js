(A, B, Q) => {
  let Z = [...B];
  let G = false;
  let Y = false;
  let I = B3(JF(A.at(-1)));
  for (let [W, J] of Z.entries()) {
    let X = B3(J);
    if (I + X <= Q) {
      A[A.length - 1] += J;
    } else {
      A.push(J);
      I = 0;
    }
    if (iO1.has(J)) {
      G = true;
      Y = Z.slice(W + 1, W + 1 + pO1.length).join("") === pO1;
    }
    if (G) {
      if (Y) {
        if (J === HI0) {
          G = false;
          Y = false;
        }
      } else if (J === ZR2) {
        G = false;
      }
      continue;
    }
    I += X;
    if (I === Q && W < Z.length - 1) {
      A.push("");
      I = 0;
    }
  }
  if (!I && A.at(-1).length > 0 && A.length > 1) {
    A[A.length - 2] += A.pop();
  }
}