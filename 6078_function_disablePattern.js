disablePattern(A) {
    if (A >= this.predicates.length) {
      throw new Error(`Pattern index is ${A} but the pattern count is ${this.predicates.length}`);
    }
    t1._ts_query_disable_pattern(this[0], A);
  }