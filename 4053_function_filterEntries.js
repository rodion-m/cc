filterEntries(A, B) {
    let Q = this.subwalks.get(A);
    let Z = this.child();
    for (let G of B) {
      for (let Y of Q) {
        let I = Y.isAbsolute();
        let W = Y.pattern();
        let J = Y.rest();
        if (W === OJ) {
          Z.testGlobstar(G, Y, J, I);
        } else if (W instanceof RegExp) {
          Z.testRegExp(G, W, J, I);
        } else {
          Z.testString(G, W, J, I);
        }
      }
    }
    return Z;
  }