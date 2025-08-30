(Y17, ie2) => {
  var HZ1 = Se2();
  var {
    stdout: lH0,
    stderr: pH0
  } = ke2();
  var {
    stringReplaceAll: jP6,
    stringEncaseCRLFWithFirstIndex: yP6
  } = xe2();
  var {
    isArray: Iy1
  } = Array;
  var me2 = ["ansi", "ansi", "ansi256", "ansi16m"];
  var Ke = Object.create(null);
  var kP6 = (A, B = {}) => {
    if (B.level && (!Number.isInteger(B.level) || !(B.level >= 0) || !(B.level <= 3))) {
      throw new Error("The `level` option should be an integer from 0 to 3");
    }
    let Q = lH0 ? lH0.level : 0;
    A.level = B.level === undefined ? Q : B.level;
  };
  class de2 {
    constructor(A) {
      return ce2(A);
    }
  }
  var ce2 = A => {
    let B = {};
    kP6(B, A);
    B.template = (...Q) => pe2(B.template, ...Q);
    Object.setPrototypeOf(B, Wy1.prototype);
    Object.setPrototypeOf(B.template, B);
    B.template.constructor = () => {
      throw new Error("`chalk.constructor()` is deprecated. Use `new chalk.Instance()` instead.");
    };
    B.template.Instance = de2;
    return B.template;
  };
  function Wy1(A) {
    return ce2(A);
  }
  for (let [A, B] of Object.entries(HZ1)) {
    Ke[A] = {
      get() {
        let Q = Jy1(this, iH0(B.open, B.close, this._styler), this._isEmpty);
        Object.defineProperty(this, A, {
          value: Q
        });
        return Q;
      }
    };
  }
  Ke.visible = {
    get() {
      let A = Jy1(this, this._styler, true);
      Object.defineProperty(this, "visible", {
        value: A
      });
      return A;
    }
  };
  var le2 = ["rgb", "hex", "keyword", "hsl", "hsv", "hwb", "ansi", "ansi256"];
  for (let A of le2) {
    Ke[A] = {
      get() {
        let {
          level: B
        } = this;
        return function (...Q) {
          let Z = iH0(HZ1.color[me2[B]][A](...Q), HZ1.color.close, this._styler);
          return Jy1(this, Z, this._isEmpty);
        };
      }
    };
  }
  for (let A of le2) {
    let B = "bg" + A[0].toUpperCase() + A.slice(1);
    Ke[B] = {
      get() {
        let {
          level: Q
        } = this;
        return function (...Z) {
          let G = iH0(HZ1.bgColor[me2[Q]][A](...Z), HZ1.bgColor.close, this._styler);
          return Jy1(this, G, this._isEmpty);
        };
      }
    };
  }
  var _P6 = Object.defineProperties(() => {}, {
    ...Ke,
    level: {
      enumerable: true,
      get() {
        return this._generator.level;
      },
      set(A) {
        this._generator.level = A;
      }
    }
  });
  var iH0 = (A, B, Q) => {
    let Z;
    let G;
    if (Q === undefined) {
      Z = A;
      G = B;
    } else {
      Z = Q.openAll + A;
      G = B + Q.closeAll;
    }
    return {
      open: A,
      close: B,
      openAll: Z,
      closeAll: G,
      parent: Q
    };
  };
  var Jy1 = (A, B, Q) => {
    let Z = (...G) => {
      if (Iy1(G[0]) && Iy1(G[0].raw)) {
        return ue2(Z, pe2(Z, ...G));
      }
      return ue2(Z, G.length === 1 ? "" + G[0] : G.join(" "));
    };
    Object.setPrototypeOf(Z, _P6);
    Z._generator = A;
    Z._styler = B;
    Z._isEmpty = Q;
    return Z;
  };
  var ue2 = (A, B) => {
    if (A.level <= 0 || !B) {
      if (A._isEmpty) {
        return "";
      } else {
        return B;
      }
    }
    let Q = A._styler;
    if (Q === undefined) {
      return B;
    }
    let {
      openAll: Z,
      closeAll: G
    } = Q;
    if (B.indexOf("") !== -1) {
      while (Q !== undefined) {
        B = jP6(B, Q.close, Q.open);
        Q = Q.parent;
      }
    }
    let Y = B.indexOf(`
`);
    if (Y !== -1) {
      B = yP6(B, G, Z, Y);
    }
    return Z + B + G;
  };
  var cH0;
  var pe2 = (A, ...B) => {
    let [Q] = B;
    if (!Iy1(Q) || !Iy1(Q.raw)) {
      return B.join(" ");
    }
    let Z = B.slice(1);
    let G = [Q.raw[0]];
    for (let Y = 1; Y < Q.length; Y++) {
      G.push(String(Z[Y - 1]).replace(/[{}\\]/g, "\\$&"), String(Q.raw[Y]));
    }
    if (cH0 === undefined) {
      cH0 = ge2();
    }
    return cH0(A, G.join(""));
  };
  Object.defineProperties(Wy1.prototype, Ke);
  var Xy1 = Wy1();
  Xy1.supportsColor = lH0;
  Xy1.stderr = Wy1({
    level: pH0 ? pH0.level : 0
  });
  Xy1.stderr.supportsColor = pH0;
  ie2.exports = Xy1;
}