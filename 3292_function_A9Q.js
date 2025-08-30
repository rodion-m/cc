(A, B) => {
  if (P0.isAsyncFn(A)) {
    return function (...Q) {
      let Z = Q.pop();
      A.apply(this, Q).then(G => {
        try {
          if (B) {
            Z(null, ...B(G));
          } else {
            Z(null, G);
          }
        } catch (Y) {
          Z(Y);
        }
      }, Z);
    };
  } else {
    return A;
  }
}