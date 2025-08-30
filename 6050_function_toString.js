toString() {
    Y4(this);
    let A = t1._ts_node_to_string_wasm(this.tree[0]);
    let B = t1.AsciiToString(A);
    t1._free(A);
    return B;
  }