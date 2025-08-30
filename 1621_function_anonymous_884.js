ILA => {
  Object.defineProperty(ILA, "__esModule", {
    value: true
  });
  ILA.default = undefined;
  var GLA = YLA(ZLA());
  var dM9 = YLA(ve1());
  var cM9 = g91();
  function YLA(A) {
    if (A && A.__esModule) {
      return A;
    } else {
      return {
        default: A
      };
    }
  }
  function lM9(A, B, Q) {
    if (GLA.default.randomUUID && !B && !A) {
      return GLA.default.randomUUID();
    }
    A = A || {};
    let Z = A.random || (A.rng || dM9.default)();
    Z[6] = Z[6] & 15 | 64;
    Z[8] = Z[8] & 63 | 128;
    if (B) {
      Q = Q || 0;
      for (let G = 0; G < 16; ++G) {
        B[Q + G] = Z[G];
      }
      return B;
    }
    return cM9.unsafeStringify(Z);
  }
  var pM9 = lM9;
  ILA.default = pM9;
}