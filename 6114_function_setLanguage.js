setLanguage(A) {
    let B;
    if (!A) {
      B = 0;
      this.language = null;
    } else if (A.constructor === Uo2) {
      B = A[0];
      let Q = t1._ts_language_version(B);
      if (Q < eK0 || tK0 < Q) {
        throw new Error(`Incompatible language version ${Q}. Compatibility range ${eK0} through ${tK0}.`);
      }
      this.language = A;
    } else {
      throw new Error("Argument must be a Language");
    }
    t1._ts_parser_set_language(this[0], B);
    return this;
  }