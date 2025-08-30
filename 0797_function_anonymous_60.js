(yx0, RX1) => {
  var EQQ = X1("tty");
  var OX1 = X1("util");
  yx0.init = OQQ;
  yx0.log = NQQ;
  yx0.formatArgs = wQQ;
  yx0.save = LQQ;
  yx0.load = MQQ;
  yx0.useColors = $QQ;
  yx0.destroy = OX1.deprecate(() => {}, "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
  yx0.colors = [6, 2, 3, 4, 5, 1];
  try {
    let A = Sx0();
    if (A && (A.stderr || A).level >= 2) {
      yx0.colors = [20, 21, 26, 27, 32, 33, 38, 39, 40, 41, 42, 43, 44, 45, 56, 57, 62, 63, 68, 69, 74, 75, 76, 77, 78, 79, 80, 81, 92, 93, 98, 99, 112, 113, 128, 129, 134, 135, 148, 149, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 178, 179, 184, 185, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 214, 215, 220, 221];
    }
  } catch (A) {}
  yx0.inspectOpts = Object.keys(process.env).filter(A => {
    return /^debug_/i.test(A);
  }).reduce((A, B) => {
    let Q = B.substring(6).toLowerCase().replace(/_([a-z])/g, (G, Y) => {
      return Y.toUpperCase();
    });
    let Z = process.env[B];
    if (/^(yes|on|true|enabled)$/i.test(Z)) {
      Z = true;
    } else if (/^(no|off|false|disabled)$/i.test(Z)) {
      Z = false;
    } else if (Z === "null") {
      Z = null;
    } else {
      Z = Number(Z);
    }
    A[Q] = Z;
    return A;
  }, {});
  function $QQ() {
    if ("colors" in yx0.inspectOpts) {
      return Boolean(yx0.inspectOpts.colors);
    } else {
      return EQQ.isatty(process.stderr.fd);
    }
  }
  function wQQ(A) {
    let {
      namespace: B,
      useColors: Q
    } = this;
    if (Q) {
      let Z = this.color;
      let G = "[3" + (Z < 8 ? Z : "8;5;" + Z);
      let Y = `  ${G};1m${B} \x1B[0m`;
      A[0] = Y + A[0].split(`
`).join(`
${Y}`);
      A.push(G + "m+" + RX1.exports.humanize(this.diff) + "[0m");
    } else {
      A[0] = qQQ() + B + " " + A[0];
    }
  }
  function qQQ() {
    if (yx0.inspectOpts.hideDate) {
      return "";
    }
    return new Date().toISOString() + " ";
  }
  function NQQ(...A) {
    return process.stderr.write(`${OX1.formatWithOptions(yx0.inspectOpts, ...A)}
`);
  }
  function LQQ(A) {
    if (A) {
      process.env.DEBUG = A;
    } else {
      delete process.env.DEBUG;
    }
  }
  function MQQ() {
    return process.env.DEBUG;
  }
  function OQQ(A) {
    A.inspectOpts = {};
    let B = Object.keys(yx0.inspectOpts);
    for (let Q = 0; Q < B.length; Q++) {
      A.inspectOpts[B[Q]] = yx0.inspectOpts[B[Q]];
    }
  }
  RX1.exports = jm1()(yx0);
  var {
    formatters: jx0
  } = RX1.exports;
  jx0.o = function (A) {
    this.inspectOpts.colors = this.useColors;
    return OX1.inspect(A, this.inspectOpts).split(`
`).map(B => B.trim()).join(" ");
  };
  jx0.O = function (A) {
    this.inspectOpts.colors = this.useColors;
    return OX1.inspect(A, this.inspectOpts);
  };
}