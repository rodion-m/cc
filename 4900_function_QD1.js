function QD1(A, B) {
  let Q = new D$({
    max: 1000
  });
  let Z = (...G) => {
    let Y = B(...G);
    let I = Q.get(Y);
    if (I !== undefined) {
      return I;
    }
    let W = A(...G);
    Q.set(Y, W);
    return W;
  };
  Z.cache = {
    clear: () => Q.clear(),
    size: () => Q.size
  };
  return Z;
}