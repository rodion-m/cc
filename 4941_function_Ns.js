function Ns(A) {
  let B = [];
  let Q = false;
  async function Z() {
    if (Q) {
      return;
    }
    if (B.length === 0) {
      return;
    }
    Q = true;
    while (B.length > 0) {
      let {
        args: G,
        resolve: Y,
        reject: I,
        context: W
      } = B.shift();
      try {
        let J = await A.apply(W, G);
        Y(J);
      } catch (J) {
        I(J);
      }
    }
    Q = false;
    if (B.length > 0) {
      Z();
    }
  }
  return function (...G) {
    return new Promise((Y, I) => {
      B.push({
        args: G,
        resolve: Y,
        reject: I,
        context: this
      });
      Z();
    });
  };
}