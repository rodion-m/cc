remove(A = () => false) {
    let B = [];
    for (let Q = 0, Z = this._docs.length; Q < Z; Q += 1) {
      let G = this._docs[Q];
      if (A(G, Q)) {
        this.removeAt(Q);
        Q -= 1;
        Z -= 1;
        B.push(G);
      }
    }
    return B;
  }