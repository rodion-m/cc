get children() {
    if (!this._children) {
      Y4(this);
      t1._ts_node_children_wasm(this.tree[0]);
      let A = t1.getValue(fB, "i32");
      let B = t1.getValue(fB + ZQ, "i32");
      this._children = new Array(A);
      if (A > 0) {
        let Q = B;
        for (let Z = 0; Z < A; Z++) {
          this._children[Z] = NZ(this.tree, Q);
          Q += AH;
        }
        t1._free(B);
      }
    }
    return this._children;
  }