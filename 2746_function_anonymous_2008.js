ANB => {
  Object.defineProperty(ANB, "__esModule", {
    value: true
  });
  ANB.addCommonProtos = ANB.loadProtosWithOptionsSync = ANB.loadProtosWithOptions = undefined;
  var oqB = X1("fs");
  var tqB = X1("path");
  var L11 = Cv1();
  function eqB(A, B) {
    let Q = A.resolvePath;
    A.resolvePath = (Z, G) => {
      if (tqB.isAbsolute(G)) {
        return G;
      }
      for (let Y of B) {
        let I = tqB.join(Y, G);
        try {
          oqB.accessSync(I, oqB.constants.R_OK);
          return I;
        } catch (W) {
          continue;
        }
      }
      process.emitWarning(`${G} not found in any of the include paths ${B}`);
      return Q(Z, G);
    };
  }
  async function x75(A, B) {
    let Q = new L11.Root();
    B = B || {};
    if (B.includeDirs) {
      if (!Array.isArray(B.includeDirs)) {
        return Promise.reject(new Error("The includeDirs option must be an array"));
      }
      eqB(Q, B.includeDirs);
    }
    let Z = await Q.load(A, B);
    Z.resolveAll();
    return Z;
  }
  ANB.loadProtosWithOptions = x75;
  function v75(A, B) {
    let Q = new L11.Root();
    B = B || {};
    if (B.includeDirs) {
      if (!Array.isArray(B.includeDirs)) {
        throw new Error("The includeDirs option must be an array");
      }
      eqB(Q, B.includeDirs);
    }
    let Z = Q.loadSync(A, B);
    Z.resolveAll();
    return Z;
  }
  ANB.loadProtosWithOptionsSync = v75;
  function b75() {
    let A = aqB();
    let B = nw0();
    let Q = sqB();
    let Z = rqB();
    L11.common("api", A.nested.google.nested.protobuf.nested);
    L11.common("descriptor", B.nested.google.nested.protobuf.nested);
    L11.common("source_context", Q.nested.google.nested.protobuf.nested);
    L11.common("type", Z.nested.google.nested.protobuf.nested);
  }
  ANB.addCommonProtos = b75;
}