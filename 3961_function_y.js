#y(A, B) {
    for (let Q = B.provisional; Q < B.length; Q++) {
      let Z = B[Q];
      if ((this.nocase ? bH1(A.name) : qQ1(A.name)) !== Z.#w) {
        continue;
      }
      return this.#m(A, Z, Q, B);
    }
  }