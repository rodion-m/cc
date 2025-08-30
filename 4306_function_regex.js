_regex(A, B, Q) {
    return this.refinement(Z => A.test(Z), {
      validation: B,
      code: aA.invalid_string,
      ...BQ.errToObj(Q)
    });
  }