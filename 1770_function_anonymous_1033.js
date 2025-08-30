(uE8, wnA) => {
  var {
    wellknownHeaderNames: EnA,
    headerNameLowerCasedRecord: SQ4
  } = _$1();
  class Sa {
    value = null;
    left = null;
    middle = null;
    right = null;
    code;
    constructor(A, B, Q) {
      if (Q === undefined || Q >= A.length) {
        throw new TypeError("Unreachable");
      }
      if ((this.code = A.charCodeAt(Q)) > 127) {
        throw new TypeError("key must be ascii string");
      }
      if (A.length !== ++Q) {
        this.middle = new Sa(A, B, Q);
      } else {
        this.value = B;
      }
    }
    add(A, B) {
      let Q = A.length;
      if (Q === 0) {
        throw new TypeError("Unreachable");
      }
      let Z = 0;
      let G = this;
      while (true) {
        let Y = A.charCodeAt(Z);
        if (Y > 127) {
          throw new TypeError("key must be ascii string");
        }
        if (G.code === Y) {
          if (Q === ++Z) {
            G.value = B;
            break;
          } else if (G.middle !== null) {
            G = G.middle;
          } else {
            G.middle = new Sa(A, B, Z);
            break;
          }
        } else if (G.code < Y) {
          if (G.left !== null) {
            G = G.left;
          } else {
            G.left = new Sa(A, B, Z);
            break;
          }
        } else if (G.right !== null) {
          G = G.right;
        } else {
          G.right = new Sa(A, B, Z);
          break;
        }
      }
    }
    search(A) {
      let B = A.length;
      let Q = 0;
      let Z = this;
      while (Z !== null && Q < B) {
        let G = A[Q];
        if (G <= 90 && G >= 65) {
          G |= 32;
        }
        while (Z !== null) {
          if (G === Z.code) {
            if (B === ++Q) {
              return Z;
            }
            Z = Z.middle;
            break;
          }
          Z = Z.code < G ? Z.left : Z.right;
        }
      }
      return null;
    }
  }
  class $Q0 {
    node = null;
    insert(A, B) {
      if (this.node === null) {
        this.node = new Sa(A, B, 0);
      } else {
        this.node.add(A, B);
      }
    }
    lookup(A) {
      return this.node?.search(A)?.value ?? null;
    }
  }
  var $nA = new $Q0();
  for (let A = 0; A < EnA.length; ++A) {
    let B = SQ4[EnA[A]];
    $nA.insert(B, B);
  }
  wnA.exports = {
    TernarySearchTree: $Q0,
    tree: $nA
  };
}