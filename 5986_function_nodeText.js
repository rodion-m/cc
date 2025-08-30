get nodeText() {
    b7(this);
    let B = t1._ts_tree_cursor_start_index_wasm(this.tree[0]);
    let Q = t1._ts_tree_cursor_end_index_wasm(this.tree[0]);
    t1._ts_tree_cursor_start_position_wasm(this.tree[0]);
    let Z = du(fB);
    return BH0(this.tree, B, Q, Z);
  }