ll0 => {
  Object.defineProperty(ll0, "__esModule", {
    value: true
  });
  var cqQ = (A, B, Q) => {
    let Z;
    let G;
    return Y => {
      if (B.value >= 0) {
        if (Y || Q) {
          G = B.value - (Z || 0);
          if (G || Z === undefined) {
            Z = B.value;
            B.delta = G;
            A(B);
          }
        }
      }
    };
  };
  ll0.bindReporter = cqQ;
}