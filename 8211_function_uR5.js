async function uR5() {
  let A = M1();
  let B = BA();
  try {
    return A.readdirSync(B).map(Z => {
      let G = WJ.join(B, Z.name);
      let Y = WJ.relative(B, G);
      if (Z.isDirectory()) {
        return Y + WJ.sep;
      } else {
        return Y;
      }
    });
  } catch (Q) {
    w1(Q);
    return [];
  }
}