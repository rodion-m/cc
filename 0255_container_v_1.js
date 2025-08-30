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