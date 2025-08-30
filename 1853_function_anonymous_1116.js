(Hw8, Z02) => {
  var {
    maxUnsigned16Bit: HW4
  } = zg();
  var _40;
  var h61 = null;
  var Cs = 16386;
  try {
    _40 = X1("node:crypto");
  } catch {
    _40 = {
      randomFillSync: function A(B, Q, Z) {
        for (let G = 0; G < B.length; ++G) {
          B[G] = Math.random() * 255 | 0;
        }
        return B;
      }
    };
  }
  function zW4() {
    if (Cs === 16386) {
      Cs = 0;
      _40.randomFillSync(h61 ??= Buffer.allocUnsafe(16386), 0, 16386);
    }
    return [h61[Cs++], h61[Cs++], h61[Cs++], h61[Cs++]];
  }
  class Q02 {
    constructor(A) {
      this.frameData = A;
    }
    createFrame(A) {
      let B = this.frameData;
      let Q = zW4();
      let Z = B?.byteLength ?? 0;
      let G = Z;
      let Y = 6;
      if (Z > HW4) {
        Y += 8;
        G = 127;
      } else if (Z > 125) {
        Y += 2;
        G = 126;
      }
      let I = Buffer.allocUnsafe(Z + Y);
      I[0] = I[1] = 0;
      I[0] |= 128;
      I[0] = (I[0] & 240) + A;
      /*! ws. MIT License. Einar Otto Stangvik <einaros@gmail.com> */
      I[Y - 4] = Q[0];
      I[Y - 3] = Q[1];
      I[Y - 2] = Q[2];
      I[Y - 1] = Q[3];
      I[1] = G;
      if (G === 126) {
        I.writeUInt16BE(Z, 2);
      } else if (G === 127) {
        I[2] = I[3] = 0;
        I.writeUIntBE(Z, 4, 6);
      }
      I[1] |= 128;
      for (let W = 0; W < Z; ++W) {
        I[Y + W] = B[W] ^ Q[W & 3];
      }
      return I;
    }
  }
  Z02.exports = {
    WebsocketFrameSend: Q02
  };
}