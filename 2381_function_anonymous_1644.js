(B17, Pe2) => {
  var Me2 = (A, B) => (...Q) => {
    return `\x1B[${A(...Q) + B}m`;
  };
  var Oe2 = (A, B) => (...Q) => {
    let Z = A(...Q);
    return `\x1B[${38 + B};5;${Z}m`;
  };
  var Re2 = (A, B) => (...Q) => {
    let Z = A(...Q);
    return `\x1B[${38 + B};2;${Z[0]};${Z[1]};${Z[2]}m`;
  };
  var Yy1 = A => A;
  var Te2 = (A, B, Q) => [A, B, Q];
  var Fe = (A, B, Q) => {
    Object.defineProperty(A, B, {
      get: () => {
        let Z = Q();
        Object.defineProperty(A, B, {
          value: Z,
          enumerable: true,
          configurable: true
        });
        return Z;
      },
      enumerable: true,
      configurable: true
    });
  };
  var uH0;
  var Ve = (A, B, Q, Z) => {
    if (uH0 === undefined) {
      uH0 = qW0();
    }
    let G = Z ? 10 : 0;
    let Y = {};
    for (let [I, W] of Object.entries(uH0)) {
      let J = I === "ansi16" ? "ansi" : I;
      if (I === B) {
        Y[J] = A(Q, G);
      } else if (typeof W === "object") {
        Y[J] = A(W[B], G);
      }
    }
    return Y;
  };
  function $P6() {
    let A = new Map();
    let B = {
      modifier: {
        reset: [0, 0],
        bold: [1, 22],
        dim: [2, 22],
        italic: [3, 23],
        underline: [4, 24],
        inverse: [7, 27],
        hidden: [8, 28],
        strikethrough: [9, 29]
      },
      color: {
        black: [30, 39],
        red: [31, 39],
        green: [32, 39],
        yellow: [33, 39],
        blue: [34, 39],
        magenta: [35, 39],
        cyan: [36, 39],
        white: [37, 39],
        blackBright: [90, 39],
        redBright: [91, 39],
        greenBright: [92, 39],
        yellowBright: [93, 39],
        blueBright: [94, 39],
        magentaBright: [95, 39],
        cyanBright: [96, 39],
        whiteBright: [97, 39]
      },
      bgColor: {
        bgBlack: [40, 49],
        bgRed: [41, 49],
        bgGreen: [42, 49],
        bgYellow: [43, 49],
        bgBlue: [44, 49],
        bgMagenta: [45, 49],
        bgCyan: [46, 49],
        bgWhite: [47, 49],
        bgBlackBright: [100, 49],
        bgRedBright: [101, 49],
        bgGreenBright: [102, 49],
        bgYellowBright: [103, 49],
        bgBlueBright: [104, 49],
        bgMagentaBright: [105, 49],
        bgCyanBright: [106, 49],
        bgWhiteBright: [107, 49]
      }
    };
    B.color.gray = B.color.blackBright;
    B.bgColor.bgGray = B.bgColor.bgBlackBright;
    B.color.grey = B.color.blackBright;
    B.bgColor.bgGrey = B.bgColor.bgBlackBright;
    for (let [Q, Z] of Object.entries(B)) {
      for (let [G, Y] of Object.entries(Z)) {
        B[G] = {
          open: `\x1B[${Y[0]}m`,
          close: `\x1B[${Y[1]}m`
        };
        Z[G] = B[G];
        A.set(Y[0], Y[1]);
      }
      Object.defineProperty(B, Q, {
        value: Z,
        enumerable: false
      });
    }
    Object.defineProperty(B, "codes", {
      value: A,
      enumerable: false
    });
    B.color.close = "[39m";
    B.bgColor.close = "[49m";
    Fe(B.color, "ansi", () => Ve(Me2, "ansi16", Yy1, false));
    Fe(B.color, "ansi256", () => Ve(Oe2, "ansi256", Yy1, false));
    Fe(B.color, "ansi16m", () => Ve(Re2, "rgb", Te2, false));
    Fe(B.bgColor, "ansi", () => Ve(Me2, "ansi16", Yy1, true));
    Fe(B.bgColor, "ansi256", () => Ve(Oe2, "ansi256", Yy1, true));
    Fe(B.bgColor, "ansi16m", () => Ve(Re2, "rgb", Te2, true));
    return B;
  }
  Object.defineProperty(Pe2, "exports", {
    enumerable: true,
    get: $P6
  });
}