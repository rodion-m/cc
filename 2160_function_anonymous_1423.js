(_f8, RS2) => {
  var dR1 = $W0();
  function PA6() {
    let A = {};
    let B = Object.keys(dR1);
    for (let Q = B.length, Z = 0; Z < Q; Z++) {
      A[B[Z]] = {
        distance: -1,
        parent: null
      };
    }
    return A;
  }
  function SA6(A) {
    let B = PA6();
    let Q = [A];
    B[A].distance = 0;
    while (Q.length) {
      let Z = Q.pop();
      let G = Object.keys(dR1[Z]);
      for (let Y = G.length, I = 0; I < Y; I++) {
        let W = G[I];
        let J = B[W];
        if (J.distance === -1) {
          J.distance = B[Z].distance + 1;
          J.parent = Z;
          Q.unshift(W);
        }
      }
    }
    return B;
  }
  function jA6(A, B) {
    return function (Q) {
      return B(A(Q));
    };
  }
  function yA6(A, B) {
    let Q = [B[A].parent, A];
    let Z = dR1[B[A].parent][A];
    let G = B[A].parent;
    while (B[G].parent) {
      Q.unshift(B[G].parent);
      Z = jA6(dR1[B[G].parent][G], Z);
      G = B[G].parent;
    }
    Z.conversion = Q;
    return Z;
  }
  RS2.exports = function (A) {
    let B = SA6(A);
    let Q = {};
    let Z = Object.keys(B);
    for (let G = Z.length, Y = 0; Y < G; Y++) {
      let I = Z[Y];
      if (B[I].parent === null) {
        continue;
      }
      Q[I] = yA6(I, B);
    }
    return Q;
  };
}