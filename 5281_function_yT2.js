function yT2(A) {
  let B = [];
  let Q = [];
  for (let Z of A) {
    if (Z.type === "ansi") {
      B = CR1(B, [Z]);
    } else if (Z.type === "char") {
      Q.push({
        ...Z,
        styles: [...B]
      });
    }
  }
  return Q;
}