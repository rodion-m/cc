(b68, oH1) => {
  function x8A(A) {
    if (Array.isArray(A)) {
      return A;
    } else {
      return [A];
    }
  }
  var J99 = undefined;
  var Br1 = "";
  var k8A = " ";
  var Ar1 = "\\";
  var X99 = /^\s+$/;
  var F99 = /(?:[^\\]|^)\\$/;
  var V99 = /^\\!/;
  var K99 = /^\\#/;
  var H99 = /\r?\n/g;
  var z99 = /^\.{0,2}\/|^\.{1,2}$/;
  var D99 = /\/$/;
  var Fi = "/";
  var v8A = "node-ignore";
  if (typeof Symbol !== "undefined") {
    v8A = Symbol.for("node-ignore");
  }
  var b8A = v8A;
  var Vi = (A, B, Q) => {
    Object.defineProperty(A, B, {
      value: Q
    });
    return Q;
  };
  var C99 = /([0-z])-([0-z])/g;
  var f8A = () => false;
  var U99 = A => A.replace(C99, (B, Q, Z) => Q.charCodeAt(0) <= Z.charCodeAt(0) ? B : Br1);
  var E99 = A => {
    let {
      length: B
    } = A;
    return A.slice(0, B - B % 2);
  };
  var $99 = [[/^\uFEFF/, () => Br1], [/((?:\\\\)*?)(\\?\s+)$/, (A, B, Q) => B + (Q.indexOf("\\") === 0 ? k8A : Br1)], [/(\\+?)\s/g, (A, B) => {
    let {
      length: Q
    } = B;
    return B.slice(0, Q - Q % 2) + k8A;
  }], [/[\\$.|*+(){^]/g, A => `\\${A}`], [/(?!\\)\?/g, () => "[^/]"], [/^\//, () => "^"], [/\//g, () => "\\/"], [/^\^*\\\*\\\*\\\//, () => "^(?:.*\\/)?"], [/^(?=[^^])/, function A() {
    if (!/\/(?!$)/.test(this)) {
      return "(?:^|\\/)";
    } else {
      return "^";
    }
  }], [/\\\/\\\*\\\*(?=\\\/|$)/g, (A, B, Q) => B + 6 < Q.length ? "(?:\\/[^\\/]+)*" : "\\/.+"], [/(^|[^\\]+)(\\\*)+(?=.+)/g, (A, B, Q) => {
    let Z = Q.replace(/\\\*/g, "[^\\/]*");
    return B + Z;
  }], [/\\\\\\(?=[$.|*+(){^])/g, () => Ar1], [/\\\\/g, () => Ar1], [/(\\)?\[([^\]/]*?)(\\*)($|\])/g, (A, B, Q, Z, G) => B === Ar1 ? `\\[${Q}${E99(Z)}${G}` : G === "]" ? Z.length % 2 === 0 ? `[${U99(Q)}${Z}]` : "[]" : "[]"], [/(?:[^*])$/, A => /\/$/.test(A) ? `${A}$` : `${A}(?=$|\\/$)`]];
  var w99 = /(^|\\\/)?\\\*$/;
  var TQ1 = "regex";
  var sH1 = "checkRegex";
  var _8A = "_";
  var q99 = {
    [TQ1](A, B) {
      return `${B ? `${B}[^/]+` : "[^/]*"}(?=$|\\/$)`;
    },
    [sH1](A, B) {
      return `${B ? `${B}[^/]*` : "[^/]*"}(?=$|\\/$)`;
    }
  };
  var N99 = A => $99.reduce((B, [Q, Z]) => B.replace(Q, Z.bind(A)), A);
  var rH1 = A => typeof A === "string";
  var L99 = A => A && rH1(A) && !X99.test(A) && !F99.test(A) && A.indexOf("#") !== 0;
  var M99 = A => A.split(H99).filter(Boolean);
  class h8A {
    constructor(A, B, Q, Z, G, Y) {
      this.pattern = A;
      this.mark = B;
      this.negative = G;
      Vi(this, "body", Q);
      Vi(this, "ignoreCase", Z);
      Vi(this, "regexPrefix", Y);
    }
    get regex() {
      let A = _8A + TQ1;
      if (this[A]) {
        return this[A];
      }
      return this._make(TQ1, A);
    }
    get checkRegex() {
      let A = _8A + sH1;
      if (this[A]) {
        return this[A];
      }
      return this._make(sH1, A);
    }
    _make(A, B) {
      let Q = this.regexPrefix.replace(w99, q99[A]);
      let Z = this.ignoreCase ? new RegExp(Q, "i") : new RegExp(Q);
      return Vi(this, B, Z);
    }
  }
  var O99 = ({
    pattern: A,
    mark: B
  }, Q) => {
    let Z = false;
    let G = A;
    if (G.indexOf("!") === 0) {
      Z = true;
      G = G.substr(1);
    }
    G = G.replace(V99, "!").replace(K99, "#");
    let Y = N99(G);
    return new h8A(A, B, G, Q, Z, Y);
  };
  class g8A {
    constructor(A) {
      this._ignoreCase = A;
      this._rules = [];
    }
    _add(A) {
      if (A && A[b8A]) {
        this._rules = this._rules.concat(A._rules._rules);
        this._added = true;
        return;
      }
      if (rH1(A)) {
        A = {
          pattern: A
        };
      }
      if (L99(A.pattern)) {
        let B = O99(A, this._ignoreCase);
        this._added = true;
        this._rules.push(B);
      }
    }
    add(A) {
      this._added = false;
      x8A(rH1(A) ? M99(A) : A).forEach(this._add, this);
      return this._added;
    }
    test(A, B, Q) {
      let Z = false;
      let G = false;
      let Y;
      this._rules.forEach(W => {
        let {
          negative: J
        } = W;
        if (G === J && Z !== G || J && !Z && !G && !B) {
          return;
        }
        if (!W[Q].test(A)) {
          return;
        }
        Z = !J;
        G = J;
        Y = J ? J99 : W;
      });
      let I = {
        ignored: Z,
        unignored: G
      };
      if (Y) {
        I.rule = Y;
      }
      return I;
    }
  }
  var R99 = (A, B) => {
    throw new B(A);
  };
  var TR = (A, B, Q) => {
    if (!rH1(A)) {
      return Q(`path must be a string, but got \`${B}\``, TypeError);
    }
    if (!A) {
      return Q("path must not be empty", TypeError);
    }
    if (TR.isNotRelative(A)) {
      return Q(`path should be a \`path.relative()\`d string, but got "${B}"`, RangeError);
    }
    return true;
  };
  var u8A = A => z99.test(A);
  TR.isNotRelative = u8A;
  TR.convert = A => A;
  class m8A {
    constructor({
      ignorecase: A = true,
      ignoreCase: B = A,
      allowRelativePaths: Q = false
    } = {}) {
      Vi(this, b8A, true);
      this._rules = new g8A(B);
      this._strictPathCheck = !Q;
      this._initCache();
    }
    _initCache() {
      this._ignoreCache = Object.create(null);
      this._testCache = Object.create(null);
    }
    add(A) {
      if (this._rules.add(A)) {
        this._initCache();
      }
      return this;
    }
    addPattern(A) {
      return this.add(A);
    }
    _test(A, B, Q, Z) {
      let G = A && TR.convert(A);
      TR(G, A, this._strictPathCheck ? R99 : f8A);
      return this._t(G, B, Q, Z);
    }
    checkIgnore(A) {
      if (!D99.test(A)) {
        return this.test(A);
      }
      let B = A.split(Fi).filter(Boolean);
      B.pop();
      if (B.length) {
        let Q = this._t(B.join(Fi) + Fi, this._testCache, true, B);
        if (Q.ignored) {
          return Q;
        }
      }
      return this._rules.test(A, false, sH1);
    }
    _t(A, B, Q, Z) {
      if (A in B) {
        return B[A];
      }
      if (!Z) {
        Z = A.split(Fi).filter(Boolean);
      }
      Z.pop();
      if (!Z.length) {
        return B[A] = this._rules.test(A, Q, TQ1);
      }
      let G = this._t(Z.join(Fi) + Fi, B, Q, Z);
      return B[A] = G.ignored ? G : this._rules.test(A, Q, TQ1);
    }
    ignores(A) {
      return this._test(A, this._ignoreCache, false).ignored;
    }
    createFilter() {
      return A => !this.ignores(A);
    }
    filter(A) {
      return x8A(A).filter(this.createFilter());
    }
    test(A) {
      return this._test(A, this._testCache, true);
    }
  }
  var Qr1 = A => new m8A(A);
  var T99 = A => TR(A && TR.convert(A), A, f8A);
  var d8A = () => {
    let A = Q => /^\\\\\?\\/.test(Q) || /["<>|\u0000-\u001F]+/u.test(Q) ? Q : Q.replace(/\\/g, "/");
    TR.convert = A;
    let B = /^[a-z]:\//i;
    TR.isNotRelative = Q => B.test(Q) || u8A(Q);
  };
  if (typeof process !== "undefined" && process.platform === "win32") {
    d8A();
  }
  oH1.exports = Qr1;
  Qr1.default = Qr1;
  oH1.exports.isPathValid = T99;
  Vi(oH1.exports, Symbol.for("setupWindows"), d8A);
}