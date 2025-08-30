tee() {
    let A = [];
    let B = [];
    let Q = this.iterator();
    let Z = G => {
      return {
        next: () => {
          if (G.length === 0) {
            let Y = Q.next();
            A.push(Y);
            B.push(Y);
          }
          return G.shift();
        }
      };
    };
    return [new XV(() => Z(A), this.controller, kA(this, y71, "f")), new XV(() => Z(B), this.controller, kA(this, y71, "f"))];
  }