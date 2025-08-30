gNA => {
  Object.defineProperty(gNA, "__esModule", {
    value: true
  });
  gNA.default = undefined;
  var DM9 = UM9(ve1());
  var CM9 = g91();
  function UM9(A) {
    if (A && A.__esModule) {
      return A;
    } else {
      return {
        default: A
      };
    }
  }
  var hNA;
  var be1;
  var fe1 = 0;
  var he1 = 0;
  function EM9(A, B, Q) {
    let Z = B && Q || 0;
    let G = B || new Array(16);
    A = A || {};
    let Y = A.node || hNA;
    let I = A.clockseq !== undefined ? A.clockseq : be1;
    if (Y == null || I == null) {
      let K = A.random || (A.rng || DM9.default)();
      if (Y == null) {
        Y = hNA = [K[0] | 1, K[1], K[2], K[3], K[4], K[5]];
      }
      if (I == null) {
        I = be1 = (K[6] << 8 | K[7]) & 16383;
      }
    }
    let W = A.msecs !== undefined ? A.msecs : Date.now();
    let J = A.nsecs !== undefined ? A.nsecs : he1 + 1;
    let X = W - fe1 + (J - he1) / 10000;
    if (X < 0 && A.clockseq === undefined) {
      I = I + 1 & 16383;
    }
    if ((X < 0 || W > fe1) && A.nsecs === undefined) {
      J = 0;
    }
    if (J >= 10000) {
      throw new Error("uuid.v1(): Can't create more than 10M uuids/sec");
    }
    fe1 = W;
    he1 = J;
    be1 = I;
    W += 12219292800000;
    let F = ((W & 268435455) * 10000 + J) % 4294967296;
    G[Z++] = F >>> 24 & 255;
    G[Z++] = F >>> 16 & 255;
    G[Z++] = F >>> 8 & 255;
    G[Z++] = F & 255;
    let V = W / 4294967296 * 10000 & 268435455;
    G[Z++] = V >>> 8 & 255;
    G[Z++] = V & 255;
    G[Z++] = V >>> 24 & 15 | 16;
    G[Z++] = V >>> 16 & 255;
    G[Z++] = I >>> 8 | 128;
    G[Z++] = I & 255;
    for (let K = 0; K < 6; ++K) {
      G[Z + K] = Y[K];
    }
    return B || CM9.unsafeStringify(G);
  }
  var $M9 = EM9;
  gNA.default = $M9;
}