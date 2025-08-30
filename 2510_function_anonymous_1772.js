I8B => {
  Object.defineProperty(I8B, "__esModule", {
    value: true
  });
  I8B.equalsCaseInsensitive = I8B.binarySearchUB = I8B.setEquals = I8B.FlatMap = I8B.isPromiseAllSettledRejectionResult = I8B.PromiseAllSettled = I8B.callWithTimeout = I8B.TimeoutError = I8B.instrumentationScopeId = I8B.hashAttributes = I8B.isNotNullish = undefined;
  function Iu6(A) {
    return A !== undefined && A !== null;
  }
  I8B.isNotNullish = Iu6;
  function Wu6(A) {
    let B = Object.keys(A);
    if (B.length === 0) {
      return "";
    }
    B = B.sort();
    return JSON.stringify(B.map(Q => [Q, A[Q]]));
  }
  I8B.hashAttributes = Wu6;
  function Ju6(A) {
    return `${A.name}:${A.version ?? ""}:${A.schemaUrl ?? ""}`;
  }
  I8B.instrumentationScopeId = Ju6;
  class c_1 extends Error {
    constructor(A) {
      super(A);
      Object.setPrototypeOf(this, c_1.prototype);
    }
  }
  I8B.TimeoutError = c_1;
  function Xu6(A, B) {
    let Q;
    let Z = new Promise(function G(Y, I) {
      Q = setTimeout(function W() {
        I(new c_1("Operation timed out."));
      }, B);
    });
    return Promise.race([A, Z]).then(G => {
      clearTimeout(Q);
      return G;
    }, G => {
      clearTimeout(Q);
      throw G;
    });
  }
  I8B.callWithTimeout = Xu6;
  async function Fu6(A) {
    return Promise.all(A.map(async B => {
      try {
        return {
          status: "fulfilled",
          value: await B
        };
      } catch (Q) {
        return {
          status: "rejected",
          reason: Q
        };
      }
    }));
  }
  I8B.PromiseAllSettled = Fu6;
  function Vu6(A) {
    return A.status === "rejected";
  }
  I8B.isPromiseAllSettledRejectionResult = Vu6;
  function Ku6(A, B) {
    let Q = [];
    A.forEach(Z => {
      Q.push(...B(Z));
    });
    return Q;
  }
  I8B.FlatMap = Ku6;
  function Hu6(A, B) {
    if (A.size !== B.size) {
      return false;
    }
    for (let Q of A) {
      if (!B.has(Q)) {
        return false;
      }
    }
    return true;
  }
  I8B.setEquals = Hu6;
  function zu6(A, B) {
    let Q = 0;
    let Z = A.length - 1;
    let G = A.length;
    while (Z >= Q) {
      let Y = Q + Math.trunc((Z - Q) / 2);
      if (A[Y] < B) {
        Q = Y + 1;
      } else {
        G = Y;
        Z = Y - 1;
      }
    }
    return G;
  }
  I8B.binarySearchUB = zu6;
  function Du6(A, B) {
    return A.toLowerCase() === B.toLowerCase();
  }
  I8B.equalsCaseInsensitive = Du6;
}