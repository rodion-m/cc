namedDescendantForIndex(A, B = A) {
    if (typeof A !== "number" || typeof B !== "number") {
      throw new Error("Arguments must be numbers");
    }
    Y4(this);
    let Q = fB + AH;
    t1.setValue(Q, A, "i32");
    t1.setValue(Q + ZQ, B, "i32");
    t1._ts_node_named_descendant_for_index_wasm(this.tree[0]);
    return NZ(this.tree);
  }