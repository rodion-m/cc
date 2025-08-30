A => {
  return new Promise((B, Q) => {
    let Z;
    let G;
    let Y = (J, X) => {
      if (G) {
        return;
      }
      G = true;
      if (Z) {
        Z(J, X);
      }
    };
    let I = J => {
      Y(J);
      B(J);
    };
    let W = J => {
      Y(J, true);
      Q(J);
    };
    A(I, W, J => Z = J).catch(W);
  });
}