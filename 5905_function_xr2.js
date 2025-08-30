function xr2(A, B, Q) {
  let Z = [];
  for (let G = B; G < Q; G++) {
    let Y = A[G];
    if (typeof Y === "string" && /^[012]$/.test(Y) && G + 2 < Q && iK0(A[G + 1])) {
      let I = A[G + 1];
      let W = A[G + 2];
      if (I.op === ">&" && typeof W === "string" && /^[012]$/.test(W)) {
        Z.push(`${Y}>&${W}`);
        G += 2;
        continue;
      }
      if (I.op === ">" && W === "/dev/null") {
        Z.push(`${Y}>/dev/null`);
        G += 2;
        continue;
      }
      if (I.op === ">" && typeof W === "string" && W.startsWith("&")) {
        let J = W.slice(1);
        if (/^[012]$/.test(J)) {
          Z.push(`${Y}>&${J}`);
          G += 2;
          continue;
        }
      }
    }
    if (typeof Y === "string") {
      Z.push(Be.default.quote([Y]));
    } else if (iK0(Y)) {
      Z.push(Y.op);
    }
  }
  return Z;
}