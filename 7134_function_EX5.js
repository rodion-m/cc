function EX5() {
  let A = ZPB();
  if (A) {
    Xt0(A, (Q, Z) => {
      let G = A?.createCounter(Q, Z);
      return {
        add(Y, I = {}) {
          let J = {
            ...Y_1(),
            ...I
          };
          G?.add(Y, J);
        }
      };
    });
  }
}