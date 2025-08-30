function Z29() {
  let A = new Map();
  for (let [B, Q] of Object.entries(AZ)) {
    for (let [Z, G] of Object.entries(Q)) {
      AZ[Z] = {
        open: `\x1B[${G[0]}m`,
        close: `\x1B[${G[1]}m`
      };
      Q[Z] = AZ[Z];
      A.set(G[0], G[1]);
    }
    Object.defineProperty(AZ, B, {
      value: Q,
      enumerable: false
    });
  }
  Object.defineProperty(AZ, "codes", {
    value: A,
    enumerable: false
  });
  AZ.color.close = "[39m";
  AZ.bgColor.close = "[49m";
  AZ.color.ansi = O6A();
  AZ.color.ansi256 = R6A();
  AZ.color.ansi16m = T6A();
  AZ.bgColor.ansi = O6A(10);
  AZ.bgColor.ansi256 = R6A(10);
  AZ.bgColor.ansi16m = T6A(10);
  Object.defineProperties(AZ, {
    rgbToAnsi256: {
      value(B, Q, Z) {
        if (B === Q && Q === Z) {
          if (B < 8) {
            return 16;
          }
          if (B > 248) {
            return 231;
          }
          return Math.round((B - 8) / 247 * 24) + 232;
        }
        return 16 + Math.round(B / 255 * 5) * 36 + Math.round(Q / 255 * 5) * 6 + Math.round(Z / 255 * 5);
      },
      enumerable: false
    },
    hexToRgb: {
      value(B) {
        let Q = /[a-f\d]{6}|[a-f\d]{3}/i.exec(B.toString(16));
        if (!Q) {
          return [0, 0, 0];
        }
        let [Z] = Q;
        if (Z.length === 3) {
          Z = [...Z].map(Y => Y + Y).join("");
        }
        let G = Number.parseInt(Z, 16);
        return [G >> 16 & 255, G >> 8 & 255, G & 255];
      },
      enumerable: false
    },
    hexToAnsi256: {
      value: B => AZ.rgbToAnsi256(...AZ.hexToRgb(B)),
      enumerable: false
    },
    ansi256ToAnsi: {
      value(B) {
        if (B < 8) {
          return 30 + B;
        }
        if (B < 16) {
          return 90 + (B - 8);
        }
        let Q;
        let Z;
        let G;
        if (B >= 232) {
          Q = ((B - 232) * 10 + 8) / 255;
          Z = Q;
          G = Q;
        } else {
          B -= 16;
          let W = B % 36;
          Q = Math.floor(B / 36) / 5;
          Z = Math.floor(W / 6) / 5;
          G = W % 6 / 5;
        }
        let Y = Math.max(Q, Z, G) * 2;
        if (Y === 0) {
          return 30;
        }
        let I = 30 + (Math.round(G) << 2 | Math.round(Z) << 1 | Math.round(Q));
        if (Y === 2) {
          I += 60;
        }
        return I;
      },
      enumerable: false
    },
    rgbToAnsi: {
      value: (B, Q, Z) => AZ.ansi256ToAnsi(AZ.rgbToAnsi256(B, Q, Z)),
      enumerable: false
    },
    hexToAnsi: {
      value: B => AZ.ansi256ToAnsi(AZ.hexToAnsi256(B)),
      enumerable: false
    }
  });
  return AZ;
}