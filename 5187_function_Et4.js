A => {
  if (A.length === 0) {
    return {
      width: 0,
      height: 0
    };
  }
  let B = rO2[A];
  if (B) {
    return B;
  }
  let Q = Oo(A);
  let Z = A.split(`
`).length;
  rO2[A] = {
    width: Q,
    height: Z
  };
  return {
    width: Q,
    height: Z
  };
}