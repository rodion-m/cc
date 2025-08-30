delete(A, B) {
    let Q = this;
    let Z = false;
    function G(Y) {
      Y = W21(Y);
      if (Y) {
        let I = P0.findKey(Q, Y);
        if (I && (!B || Tm1(Q, Q[I], I, B))) {
          delete Q[I];
          Z = true;
        }
      }
    }
    if (P0.isArray(A)) {
      A.forEach(G);
    } else {
      G(A);
    }
    return Z;
  }