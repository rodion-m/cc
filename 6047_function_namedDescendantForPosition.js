namedDescendantForPosition(A, B = A) {
    if (!n31(A) || !n31(B)) {
      throw new Error("Arguments must be {row, column} objects");
    }
    Y4(this);
    let Q = fB + AH;
    bU(Q, A);
    bU(Q + HM, B);
    t1._ts_node_named_descendant_for_position_wasm(this.tree[0]);
    return NZ(this.tree);
  }