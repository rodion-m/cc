(S_8, eO1) => {
  var {
    EMPTY_BUFFER: mt4
  } = QP();
  var $I0 = Buffer[Symbol.species];
  function dt4(A, B) {
    if (A.length === 0) {
      return mt4;
    }
    if (A.length === 1) {
      return A[0];
    }
    let Q = Buffer.allocUnsafe(B);
    let Z = 0;
    for (let G = 0; G < A.length; G++) {
      let Y = A[G];
      Q.set(Y, Z);
      Z += Y.length;
    }
    if (Z < B) {
      return new $I0(Q.buffer, Q.byteOffset, Z);
    }
    return Q;
  }
  function HR2(A, B, Q, Z, G) {
    for (let Y = 0; Y < G; Y++) {
      Q[Z + Y] = A[Y] ^ B[Y & 3];
    }
  }
  function zR2(A, B) {
    for (let Q = 0; Q < A.length; Q++) {
      A[Q] ^= B[Q & 3];
    }
  }
  function ct4(A) {
    if (A.length === A.buffer.byteLength) {
      return A.buffer;
    }
    return A.buffer.slice(A.byteOffset, A.byteOffset + A.length);
  }
  function wI0(A) {
    wI0.readOnly = true;
    if (Buffer.isBuffer(A)) {
      return A;
    }
    let B;
    if (A instanceof ArrayBuffer) {
      B = new $I0(A);
    } else if (ArrayBuffer.isView(A)) {
      B = new $I0(A.buffer, A.byteOffset, A.byteLength);
    } else {
      B = Buffer.from(A);
      wI0.readOnly = false;
    }
    return B;
  }
  eO1.exports = {
    concat: dt4,
    mask: HR2,
    toArrayBuffer: ct4,
    toBuffer: wI0,
    unmask: zR2
  };
  if (!process.env.WS_NO_BUFFER_UTIL) {
    try {
      let A = (() => {
        throw new Error("Cannot require module bufferutil");
      })();
      eO1.exports.mask = function (B, Q, Z, G, Y) {
        if (Y < 48) {
          HR2(B, Q, Z, G, Y);
        } else {
          A.mask(B, Q, Z, G, Y);
        }
      };
      eO1.exports.unmask = function (B, Q) {
        if (B.length < 32) {
          zR2(B, Q);
        } else {
          A.unmask(B, Q);
        }
      };
    } catch (A) {}
  }
}