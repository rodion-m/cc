startIndexForPattern(A) {
    if (A >= this.predicates.length) {
      throw new Error(`Pattern index is ${A} but the pattern count is ${this.predicates.length}`);
    }
    return t1._ts_query_start_byte_for_pattern(this[0], A);
  }