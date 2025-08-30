childrenForFieldId(A) {
    Y4(this);
    t1._ts_node_children_by_field_id_wasm(this.tree[0], A);
    let B = t1.getValue(fB, "i32");
    let Q = t1.getValue(fB + ZQ, "i32");
    let Z = new Array(B);
    if (B > 0) {
      let G = Q;
      for (let Y = 0; Y < B; Y++) {
        Z[Y] = NZ(this.tree, G);
        G += AH;
      }
      t1._free(Q);
    }
    return Z;
  }