function Lb1() {
  let [A, B] = Nb1.useState(() => {
    let {
      errors: Z
    } = ky();
    return Z;
  });
  let Q = Nb1.useCallback(() => {
    let {
      errors: Z
    } = ky();
    B(Z);
  }, []);
  k_1(Q);
  return A;
}