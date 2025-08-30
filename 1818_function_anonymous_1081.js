(_$8, CtA) => {
  var {
    MockNotMatchedError: Ig
  } = i90();
  var {
    kDispatches: qw1,
    kMockAgent: YZ4,
    kOriginalDispatch: IZ4,
    kOrigin: WZ4,
    kGetNetConnect: JZ4
  } = Ys();
  var {
    buildURL: XZ4
  } = s4();
  var {
    STATUS_CODES: FZ4
  } = X1("node:http");
  var {
    types: {
      isPromise: VZ4
    }
  } = X1("node:util");
  function WT(A, B) {
    if (typeof A === "string") {
      return A === B;
    }
    if (A instanceof RegExp) {
      return A.test(B);
    }
    if (typeof A === "function") {
      return A(B) === true;
    }
    return false;
  }
  function WtA(A) {
    return Object.fromEntries(Object.entries(A).map(([B, Q]) => {
      return [B.toLocaleLowerCase(), Q];
    }));
  }
  function JtA(A, B) {
    if (Array.isArray(A)) {
      for (let Q = 0; Q < A.length; Q += 2) {
        if (A[Q].toLocaleLowerCase() === B.toLocaleLowerCase()) {
          return A[Q + 1];
        }
      }
      return;
    } else if (typeof A.get === "function") {
      return A.get(B);
    } else {
      return WtA(A)[B.toLocaleLowerCase()];
    }
  }
  function s90(A) {
    let B = A.slice();
    let Q = [];
    for (let Z = 0; Z < B.length; Z += 2) {
      Q.push([B[Z], B[Z + 1]]);
    }
    return Object.fromEntries(Q);
  }
  function XtA(A, B) {
    if (typeof A.headers === "function") {
      if (Array.isArray(B)) {
        B = s90(B);
      }
      return A.headers(B ? WtA(B) : {});
    }
    if (typeof A.headers === "undefined") {
      return true;
    }
    if (typeof B !== "object" || typeof A.headers !== "object") {
      return false;
    }
    for (let [Q, Z] of Object.entries(A.headers)) {
      let G = JtA(B, Q);
      if (!WT(Z, G)) {
        return false;
      }
    }
    return true;
  }
  function ItA(A) {
    if (typeof A !== "string") {
      return A;
    }
    let B = A.split("?");
    if (B.length !== 2) {
      return A;
    }
    let Q = new URLSearchParams(B.pop());
    Q.sort();
    return [...B, Q.toString()].join("?");
  }
  function KZ4(A, {
    path: B,
    method: Q,
    body: Z,
    headers: G
  }) {
    let Y = WT(A.path, B);
    let I = WT(A.method, Q);
    let W = typeof A.body !== "undefined" ? WT(A.body, Z) : true;
    let J = XtA(A, G);
    return Y && I && W && J;
  }
  function FtA(A) {
    if (Buffer.isBuffer(A)) {
      return A;
    } else if (A instanceof Uint8Array) {
      return A;
    } else if (A instanceof ArrayBuffer) {
      return A;
    } else if (typeof A === "object") {
      return JSON.stringify(A);
    } else {
      return A.toString();
    }
  }
  function VtA(A, B) {
    let Q = B.query ? XZ4(B.path, B.query) : B.path;
    let Z = typeof Q === "string" ? ItA(Q) : Q;
    let G = A.filter(({
      consumed: Y
    }) => !Y).filter(({
      path: Y
    }) => WT(ItA(Y), Z));
    if (G.length === 0) {
      throw new Ig(`Mock dispatch not matched for path '${Z}'`);
    }
    G = G.filter(({
      method: Y
    }) => WT(Y, B.method));
    if (G.length === 0) {
      throw new Ig(`Mock dispatch not matched for method '${B.method}' on path '${Z}'`);
    }
    G = G.filter(({
      body: Y
    }) => typeof Y !== "undefined" ? WT(Y, B.body) : true);
    if (G.length === 0) {
      throw new Ig(`Mock dispatch not matched for body '${B.body}' on path '${Z}'`);
    }
    G = G.filter(Y => XtA(Y, B.headers));
    if (G.length === 0) {
      let Y = typeof B.headers === "object" ? JSON.stringify(B.headers) : B.headers;
      throw new Ig(`Mock dispatch not matched for headers '${Y}' on path '${Z}'`);
    }
    return G[0];
  }
  function HZ4(A, B, Q) {
    let Z = {
      timesInvoked: 0,
      times: 1,
      persist: false,
      consumed: false
    };
    let G = typeof Q === "function" ? {
      callback: Q
    } : {
      ...Q
    };
    let Y = {
      ...Z,
      ...B,
      pending: true,
      data: {
        error: null,
        ...G
      }
    };
    A.push(Y);
    return Y;
  }
  function n90(A, B) {
    let Q = A.findIndex(Z => {
      if (!Z.consumed) {
        return false;
      }
      return KZ4(Z, B);
    });
    if (Q !== -1) {
      A.splice(Q, 1);
    }
  }
  function KtA(A) {
    let {
      path: B,
      method: Q,
      body: Z,
      headers: G,
      query: Y
    } = A;
    return {
      path: B,
      method: Q,
      body: Z,
      headers: G,
      query: Y
    };
  }
  function a90(A) {
    let B = Object.keys(A);
    let Q = [];
    for (let Z = 0; Z < B.length; ++Z) {
      let G = B[Z];
      let Y = A[G];
      let I = Buffer.from(`${G}`);
      if (Array.isArray(Y)) {
        for (let W = 0; W < Y.length; ++W) {
          Q.push(I, Buffer.from(`${Y[W]}`));
        }
      } else {
        Q.push(I, Buffer.from(`${Y}`));
      }
    }
    return Q;
  }
  function HtA(A) {
    return FZ4[A] || "unknown";
  }
  async function zZ4(A) {
    let B = [];
    for await (let Q of A) {
      B.push(Q);
    }
    return Buffer.concat(B).toString("utf8");
  }
  function ztA(A, B) {
    let Q = KtA(A);
    let Z = VtA(this[qw1], Q);
    Z.timesInvoked++;
    if (Z.data.callback) {
      Z.data = {
        ...Z.data,
        ...Z.data.callback(A)
      };
    }
    let {
      data: {
        statusCode: G,
        data: Y,
        headers: I,
        trailers: W,
        error: J
      },
      delay: X,
      persist: F
    } = Z;
    let {
      timesInvoked: V,
      times: K
    } = Z;
    Z.consumed = !F && V >= K;
    Z.pending = V < K;
    if (J !== null) {
      n90(this[qw1], Q);
      B.onError(J);
      return true;
    }
    if (typeof X === "number" && X > 0) {
      setTimeout(() => {
        H(this[qw1]);
      }, X);
    } else {
      H(this[qw1]);
    }
    function H(D, C = Y) {
      let w = Array.isArray(A.headers) ? s90(A.headers) : A.headers;
      let L = typeof C === "function" ? C({
        ...A,
        headers: w
      }) : C;
      if (VZ4(L)) {
        L.then(P => H(D, P));
        return;
      }
      let N = FtA(L);
      let T = a90(I);
      let M = a90(W);
      B.onConnect?.(P => B.onError(P), null);
      B.onHeaders?.(G, T, z, HtA(G));
      B.onData?.(Buffer.from(N));
      B.onComplete?.(M);
      n90(D, Q);
    }
    function z() {}
    return true;
  }
  function DZ4() {
    let A = this[YZ4];
    let B = this[WZ4];
    let Q = this[IZ4];
    return function Z(G, Y) {
      if (A.isMockActive) {
        try {
          ztA.call(this, G, Y);
        } catch (I) {
          if (I instanceof Ig) {
            let W = A[JZ4]();
            if (W === false) {
              throw new Ig(`${I.message}: subsequent request to origin ${B} was not allowed (net.connect disabled)`);
            }
            if (DtA(W, B)) {
              Q.call(this, G, Y);
            } else {
              throw new Ig(`${I.message}: subsequent request to origin ${B} was not allowed (net.connect is not enabled for this origin)`);
            }
          } else {
            throw I;
          }
        }
      } else {
        Q.call(this, G, Y);
      }
    };
  }
  function DtA(A, B) {
    let Q = new URL(B);
    if (A === true) {
      return true;
    } else if (Array.isArray(A) && A.some(Z => WT(Z, Q.host))) {
      return true;
    }
    return false;
  }
  function CZ4(A) {
    if (A) {
      let {
        agent: B,
        ...Q
      } = A;
      return Q;
    }
  }
  CtA.exports = {
    getResponseData: FtA,
    getMockDispatch: VtA,
    addMockDispatch: HZ4,
    deleteMockDispatch: n90,
    buildKey: KtA,
    generateKeyValues: a90,
    matchValue: WT,
    getResponse: zZ4,
    getStatusText: HtA,
    mockDispatch: ztA,
    buildMockDispatch: DZ4,
    checkNetConnect: DtA,
    buildMockOptions: CZ4,
    getHeaderByName: JtA,
    buildHeadersFromArray: s90
  };
}