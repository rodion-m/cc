descendantsOfType(A, B = Ex, Q = Ex) {
    if (!Array.isArray(A)) {
      A = [A];
    }
    let Z = [];
    let G = this.tree.language.types;
    for (let X of A) {
      if (X == "ERROR") {
        Z.push(65535);
      }
    }
    for (let X = 0, F = G.length; X < F; X++) {
      if (A.includes(G[X])) {
        Z.push(X);
      }
    }
    let Y = t1._malloc(ZQ * Z.length);
    for (let X = 0, F = Z.length; X < F; X++) {
      t1.setValue(Y + X * ZQ, Z[X], "i32");
    }
    Y4(this);
    t1._ts_node_descendants_of_type_wasm(this.tree[0], Y, Z.length, B.row, B.column, Q.row, Q.column);
    let I = t1.getValue(fB, "i32");
    let W = t1.getValue(fB + ZQ, "i32");
    let J = new Array(I);
    if (I > 0) {
      let X = W;
      for (let F = 0; F < I; F++) {
        J[F] = NZ(this.tree, X);
        X += AH;
      }
    }
    t1._free(W);
    t1._free(Y);
    return J;
  }