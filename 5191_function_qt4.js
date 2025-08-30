function qt4() {
  let A = new Map();
  for (let [B, Q] of Object.entries($Z)) {
    for (let [Z, G] of Object.entries(Q)) {
      $Z[Z] = {
        open: `\x1B[${G[0]}m`,
        close: `\x1B[${G[1]}m`
      };
      Q[Z] = $Z[Z];
      A.set(G[0], G[1]);
    }
    Object.defineProperty($Z, B, {
      value: Q,
      enumerable: false
    });
  }
  Object.defineProperty($Z, "codes", {
    value: A,
    enumerable: false
  });
  $Z.color.close = "[39m";
  $Z.bgColor.close = "[49m";
  $Z.color.ansi = oO2();
  $Z.color.ansi256 = tO2();
  $Z.color.ansi16m = eO2();
  $Z.bgColor.ansi = oO2(10);
  $Z.bgColor.ansi256 = tO2(10);
  $Z.bgColor.ansi16m = eO2(10);
  Object.defineProperties($Z, {
    rgbToAnsi256: {
      value: (B, Q, Z) => {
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
      value: B => {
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
      value: B => $Z.rgbToAnsi256(...$Z.hexToRgb(B)),
      enumerable: false
    },
    ansi256ToAnsi: {
      value: B => {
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
      value: (B, Q, Z) => $Z.ansi256ToAnsi($Z.rgbToAnsi256(B, Q, Z)),
      enumerable: false
    },
    hexToAnsi: {
      value: B => $Z.ansi256ToAnsi($Z.hexToAnsi256(B)),
      enumerable: false
    }
  });
  return $Z;
}