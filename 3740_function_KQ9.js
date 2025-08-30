A => {
  if (!A || typeof A !== "object" || !Object.keys(A).length) {
    return mF;
  }
  let B = mF;
  return Object.assign((Z, G, Y = {}) => B(Z, G, XC(A, Y)), {
    Minimatch: class Z extends B.Minimatch {
      constructor(G, Y = {}) {
        super(G, XC(A, Y));
      }
      static defaults(G) {
        return B.defaults(XC(A, G)).Minimatch;
      }
    },
    AST: class Z extends B.AST {
      constructor(G, Y, I = {}) {
        super(G, Y, XC(A, I));
      }
      static fromGlob(G, Y = {}) {
        return B.AST.fromGlob(G, XC(A, Y));
      }
    },
    unescape: (Z, G = {}) => B.unescape(Z, XC(A, G)),
    escape: (Z, G = {}) => B.escape(Z, XC(A, G)),
    filter: (Z, G = {}) => B.filter(Z, XC(A, G)),
    defaults: Z => B.defaults(XC(A, Z)),
    makeRe: (Z, G = {}) => B.makeRe(Z, XC(A, G)),
    braceExpand: (Z, G = {}) => B.braceExpand(Z, XC(A, G)),
    match: (Z, G, Y = {}) => B.match(Z, G, XC(A, Y)),
    sep: B.sep,
    GLOBSTAR: OJ
  });
}