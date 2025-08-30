z4B => {
  Object.defineProperty(z4B, "__esModule", {
    value: true
  });
  z4B.ROOT_CONTEXT = z4B.createContextKey = undefined;
  function nf6(A) {
    return Symbol.for(A);
  }
  z4B.createContextKey = nf6;
  class v_1 {
    constructor(A) {
      let B = this;
      B._currentContext = A ? new Map(A) : new Map();
      B.getValue = Q => B._currentContext.get(Q);
      B.setValue = (Q, Z) => {
        let G = new v_1(B._currentContext);
        G._currentContext.set(Q, Z);
        return G;
      };
      B.deleteValue = Q => {
        let Z = new v_1(B._currentContext);
        Z._currentContext.delete(Q);
        return Z;
      };
    }
  }
  z4B.ROOT_CONTEXT = new v_1();
}