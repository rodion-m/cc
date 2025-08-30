copy() {
    let B = new A($x, this.tree);
    t1._ts_tree_cursor_copy_wasm(this.tree[0]);
    oz(B);
    return B;
  }