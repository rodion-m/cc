(f68, G7A) => {
  function Wr1(A) {
    if (A instanceof Map) {
      A.clear = A.delete = A.set = function () {
        throw new Error("map is read-only");
      };
    } else if (A instanceof Set) {
      A.add = A.clear = A.delete = function () {
        throw new Error("set is read-only");
      };
    }
    Object.freeze(A);
    Object.getOwnPropertyNames(A).forEach(function (B) {
      var Q = A[B];
      if (typeof Q == "object" && !Object.isFrozen(Q)) {
        Wr1(Q);
      }
    });
    return A;
  }
  var s8A = Wr1;
  var P99 = Wr1;
  s8A.default = P99;
  class Yr1 {
    constructor(A) {
      if (A.data === undefined) {
        A.data = {};
      }
      this.data = A.data;
      this.isMatchIgnored = false;
    }
    ignoreMatch() {
      this.isMatchIgnored = true;
    }
  }
  function Ki(A) {
    return A.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
  }
  function My(A, ...B) {
    let Q = Object.create(null);
    for (let Z in A) {
      Q[Z] = A[Z];
    }
    B.forEach(function (Z) {
      for (let G in Z) {
        Q[G] = Z[G];
      }
    });
    return Q;
  }
  var S99 = "</span>";
  var c8A = A => {
    return !!A.kind;
  };
  class r8A {
    constructor(A, B) {
      this.buffer = "";
      this.classPrefix = B.classPrefix;
      A.walk(this);
    }
    addText(A) {
      this.buffer += Ki(A);
    }
    openNode(A) {
      if (!c8A(A)) {
        return;
      }
      let B = A.kind;
      if (!A.sublanguage) {
        B = `${this.classPrefix}${B}`;
      }
      this.span(B);
    }
    closeNode(A) {
      if (!c8A(A)) {
        return;
      }
      this.buffer += S99;
    }
    value() {
      return this.buffer;
    }
    span(A) {
      this.buffer += `<span class="${A}">`;
    }
  }
  class Jr1 {
    constructor() {
      this.rootNode = {
        children: []
      };
      this.stack = [this.rootNode];
    }
    get top() {
      return this.stack[this.stack.length - 1];
    }
    get root() {
      return this.rootNode;
    }
    add(A) {
      this.top.children.push(A);
    }
    openNode(A) {
      let B = {
        kind: A,
        children: []
      };
      this.add(B);
      this.stack.push(B);
    }
    closeNode() {
      if (this.stack.length > 1) {
        return this.stack.pop();
      }
      return;
    }
    closeAllNodes() {
      while (this.closeNode());
    }
    toJSON() {
      return JSON.stringify(this.rootNode, null, 4);
    }
    walk(A) {
      return this.constructor._walk(A, this.rootNode);
    }
    static _walk(A, B) {
      if (typeof B === "string") {
        A.addText(B);
      } else if (B.children) {
        A.openNode(B);
        B.children.forEach(Q => this._walk(A, Q));
        A.closeNode(B);
      }
      return A;
    }
    static _collapse(A) {
      if (typeof A === "string") {
        return;
      }
      if (!A.children) {
        return;
      }
      if (A.children.every(B => typeof B === "string")) {
        A.children = [A.children.join("")];
      } else {
        A.children.forEach(B => {
          Jr1._collapse(B);
        });
      }
    }
  }
  class o8A extends Jr1 {
    constructor(A) {
      super();
      this.options = A;
    }
    addKeyword(A, B) {
      if (A === "") {
        return;
      }
      this.openNode(B);
      this.addText(A);
      this.closeNode();
    }
    addText(A) {
      if (A === "") {
        return;
      }
      this.add(A);
    }
    addSublanguage(A, B) {
      let Q = A.root;
      Q.kind = B;
      Q.sublanguage = true;
      this.add(Q);
    }
    toHTML() {
      return new r8A(this, this.options).value();
    }
    finalize() {
      return true;
    }
  }
  function j99(A) {
    return new RegExp(A.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&"), "m");
  }
  function PQ1(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function y99(...A) {
    return A.map(Q => PQ1(Q)).join("");
  }
  function k99(...A) {
    return "(" + A.map(Q => PQ1(Q)).join("|") + ")";
  }
  function _99(A) {
    return new RegExp(A.toString() + "|").exec("").length - 1;
  }
  function x99(A, B) {
    let Q = A && A.exec(B);
    return Q && Q.index === 0;
  }
  var v99 = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;
  function b99(A, B = "|") {
    let Q = 0;
    return A.map(Z => {
      Q += 1;
      let G = Q;
      let Y = PQ1(Z);
      let I = "";
      while (Y.length > 0) {
        let W = v99.exec(Y);
        if (!W) {
          I += Y;
          break;
        }
        I += Y.substring(0, W.index);
        Y = Y.substring(W.index + W[0].length);
        if (W[0][0] === "\\" && W[1]) {
          I += "\\" + String(Number(W[1]) + G);
        } else {
          I += W[0];
          if (W[0] === "(") {
            Q++;
          }
        }
      }
      return I;
    }).map(Z => `(${Z})`).join(B);
  }
  var f99 = /\b\B/;
  var t8A = "[a-zA-Z]\\w*";
  var Xr1 = "[a-zA-Z_]\\w*";
  var Fr1 = "\\b\\d+(\\.\\d+)?";
  var e8A = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)";
  var A7A = "\\b(0b[01]+)";
  var h99 = "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~";
  var g99 = (A = {}) => {
    let B = /^#![ ]*\//;
    if (A.binary) {
      A.begin = y99(B, /.*\b/, A.binary, /\b.*/);
    }
    return My({
      className: "meta",
      begin: B,
      end: /$/,
      relevance: 0,
      "on:begin": (Q, Z) => {
        if (Q.index !== 0) {
          Z.ignoreMatch();
        }
      }
    }, A);
  };
  var SQ1 = {
    begin: "\\\\[\\s\\S]",
    relevance: 0
  };
  var u99 = {
    className: "string",
    begin: "'",
    end: "'",
    illegal: "\\n",
    contains: [SQ1]
  };
  var m99 = {
    className: "string",
    begin: "\"",
    end: "\"",
    illegal: "\\n",
    contains: [SQ1]
  };
  var B7A = {
    begin: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
  };
  function Az1(A, B, Q = {}) {
    let Z = My({
      className: "comment",
      begin: A,
      end: B,
      contains: []
    }, Q);
    Z.contains.push(B7A);
    Z.contains.push({
      className: "doctag",
      begin: "(?:TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):",
      relevance: 0
    });
    return Z;
  }
  var d99 = Az1("//", "$");
  var c99 = Az1("/\\*", "\\*/");
  var l99 = Az1("#", "$");
  var p99 = {
    className: "number",
    begin: Fr1,
    relevance: 0
  };
  var i99 = {
    className: "number",
    begin: e8A,
    relevance: 0
  };
  var n99 = {
    className: "number",
    begin: A7A,
    relevance: 0
  };
  var a99 = {
    className: "number",
    begin: Fr1 + "(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
    relevance: 0
  };
  var s99 = {
    begin: /(?=\/[^/\n]*\/)/,
    contains: [{
      className: "regexp",
      begin: /\//,
      end: /\/[gimuy]*/,
      illegal: /\n/,
      contains: [SQ1, {
        begin: /\[/,
        end: /\]/,
        relevance: 0,
        contains: [SQ1]
      }]
    }]
  };
  var r99 = {
    className: "title",
    begin: t8A,
    relevance: 0
  };
  var o99 = {
    className: "title",
    begin: Xr1,
    relevance: 0
  };
  var t99 = {
    begin: "\\.\\s*" + Xr1,
    relevance: 0
  };
  function e99(A) {
    return Object.assign(A, {
      "on:begin": (B, Q) => {
        Q.data._beginMatch = B[1];
      },
      "on:end": (B, Q) => {
        if (Q.data._beginMatch !== B[1]) {
          Q.ignoreMatch();
        }
      }
    });
  }
  var eH1 = Object.freeze({
    __proto__: null,
    MATCH_NOTHING_RE: f99,
    IDENT_RE: t8A,
    UNDERSCORE_IDENT_RE: Xr1,
    NUMBER_RE: Fr1,
    C_NUMBER_RE: e8A,
    BINARY_NUMBER_RE: A7A,
    RE_STARTERS_RE: h99,
    SHEBANG: g99,
    BACKSLASH_ESCAPE: SQ1,
    APOS_STRING_MODE: u99,
    QUOTE_STRING_MODE: m99,
    PHRASAL_WORDS_MODE: B7A,
    COMMENT: Az1,
    C_LINE_COMMENT_MODE: d99,
    C_BLOCK_COMMENT_MODE: c99,
    HASH_COMMENT_MODE: l99,
    NUMBER_MODE: p99,
    C_NUMBER_MODE: i99,
    BINARY_NUMBER_MODE: n99,
    CSS_NUMBER_MODE: a99,
    REGEXP_MODE: s99,
    TITLE_MODE: r99,
    UNDERSCORE_TITLE_MODE: o99,
    METHOD_GUARD: t99,
    END_SAME_AS_BEGIN: e99
  });
  function A49(A, B) {
    if (A.input[A.index - 1] === ".") {
      B.ignoreMatch();
    }
  }
  function B49(A, B) {
    if (!B) {
      return;
    }
    if (!A.beginKeywords) {
      return;
    }
    A.begin = "\\b(" + A.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)";
    A.__beforeBegin = A49;
    A.keywords = A.keywords || A.beginKeywords;
    delete A.beginKeywords;
    if (A.relevance === undefined) {
      A.relevance = 0;
    }
  }
  function Q49(A, B) {
    if (!Array.isArray(A.illegal)) {
      return;
    }
    A.illegal = k99(...A.illegal);
  }
  function Z49(A, B) {
    if (!A.match) {
      return;
    }
    if (A.begin || A.end) {
      throw new Error("begin & end are not supported with match");
    }
    A.begin = A.match;
    delete A.match;
  }
  function G49(A, B) {
    if (A.relevance === undefined) {
      A.relevance = 1;
    }
  }
  var Y49 = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];
  var I49 = "keyword";
  function Q7A(A, B, Q = I49) {
    let Z = {};
    if (typeof A === "string") {
      G(Q, A.split(" "));
    } else if (Array.isArray(A)) {
      G(Q, A);
    } else {
      Object.keys(A).forEach(function (Y) {
        Object.assign(Z, Q7A(A[Y], B, Y));
      });
    }
    return Z;
    function G(Y, I) {
      if (B) {
        I = I.map(W => W.toLowerCase());
      }
      I.forEach(function (W) {
        let J = W.split("|");
        Z[J[0]] = [Y, W49(J[0], J[1])];
      });
    }
  }
  function W49(A, B) {
    if (B) {
      return Number(B);
    }
    if (J49(A)) {
      return 0;
    } else {
      return 1;
    }
  }
  function J49(A) {
    return Y49.includes(A.toLowerCase());
  }
  function X49(A, {
    plugins: B
  }) {
    function Q(W, J) {
      return new RegExp(PQ1(W), "m" + (A.case_insensitive ? "i" : "") + (J ? "g" : ""));
    }
    class Z {
      constructor() {
        this.matchIndexes = {};
        this.regexes = [];
        this.matchAt = 1;
        this.position = 0;
      }
      addRule(W, J) {
        J.position = this.position++;
        this.matchIndexes[this.matchAt] = J;
        this.regexes.push([J, W]);
        this.matchAt += _99(W) + 1;
      }
      compile() {
        if (this.regexes.length === 0) {
          this.exec = () => null;
        }
        let W = this.regexes.map(J => J[1]);
        this.matcherRe = Q(b99(W), true);
        this.lastIndex = 0;
      }
      exec(W) {
        this.matcherRe.lastIndex = this.lastIndex;
        let J = this.matcherRe.exec(W);
        if (!J) {
          return null;
        }
        let X = J.findIndex((V, K) => K > 0 && V !== undefined);
        let F = this.matchIndexes[X];
        J.splice(0, X);
        return Object.assign(J, F);
      }
    }
    class G {
      constructor() {
        this.rules = [];
        this.multiRegexes = [];
        this.count = 0;
        this.lastIndex = 0;
        this.regexIndex = 0;
      }
      getMatcher(W) {
        if (this.multiRegexes[W]) {
          return this.multiRegexes[W];
        }
        let J = new Z();
        this.rules.slice(W).forEach(([X, F]) => J.addRule(X, F));
        J.compile();
        this.multiRegexes[W] = J;
        return J;
      }
      resumingScanAtSamePosition() {
        return this.regexIndex !== 0;
      }
      considerAll() {
        this.regexIndex = 0;
      }
      addRule(W, J) {
        this.rules.push([W, J]);
        if (J.type === "begin") {
          this.count++;
        }
      }
      exec(W) {
        let J = this.getMatcher(this.regexIndex);
        J.lastIndex = this.lastIndex;
        let X = J.exec(W);
        if (this.resumingScanAtSamePosition()) {
          if (X && X.index === this.lastIndex) ;else {
            let F = this.getMatcher(0);
            F.lastIndex = this.lastIndex + 1;
            X = F.exec(W);
          }
        }
        if (X) {
          this.regexIndex += X.position + 1;
          if (this.regexIndex === this.count) {
            this.considerAll();
          }
        }
        return X;
      }
    }
    function Y(W) {
      let J = new G();
      W.contains.forEach(X => J.addRule(X.begin, {
        rule: X,
        type: "begin"
      }));
      if (W.terminatorEnd) {
        J.addRule(W.terminatorEnd, {
          type: "end"
        });
      }
      if (W.illegal) {
        J.addRule(W.illegal, {
          type: "illegal"
        });
      }
      return J;
    }
    function I(W, J) {
      let X = W;
      if (W.isCompiled) {
        return X;
      }
      [Z49].forEach(V => V(W, J));
      A.compilerExtensions.forEach(V => V(W, J));
      W.__beforeBegin = null;
      [B49, Q49, G49].forEach(V => V(W, J));
      W.isCompiled = true;
      let F = null;
      if (typeof W.keywords === "object") {
        F = W.keywords.$pattern;
        delete W.keywords.$pattern;
      }
      if (W.keywords) {
        W.keywords = Q7A(W.keywords, A.case_insensitive);
      }
      if (W.lexemes && F) {
        throw new Error("ERR: Prefer `keywords.$pattern` to `mode.lexemes`, BOTH are not allowed. (see mode reference) ");
      }
      F = F || W.lexemes || /\w+/;
      X.keywordPatternRe = Q(F, true);
      if (J) {
        if (!W.begin) {
          W.begin = /\B|\b/;
        }
        X.beginRe = Q(W.begin);
        if (W.endSameAsBegin) {
          W.end = W.begin;
        }
        if (!W.end && !W.endsWithParent) {
          W.end = /\B|\b/;
        }
        if (W.end) {
          X.endRe = Q(W.end);
        }
        X.terminatorEnd = PQ1(W.end) || "";
        if (W.endsWithParent && J.terminatorEnd) {
          X.terminatorEnd += (W.end ? "|" : "") + J.terminatorEnd;
        }
      }
      if (W.illegal) {
        X.illegalRe = Q(W.illegal);
      }
      if (!W.contains) {
        W.contains = [];
      }
      W.contains = [].concat(...W.contains.map(function (V) {
        return F49(V === "self" ? W : V);
      }));
      W.contains.forEach(function (V) {
        I(V, X);
      });
      if (W.starts) {
        I(W.starts, J);
      }
      X.matcher = Y(X);
      return X;
    }
    if (!A.compilerExtensions) {
      A.compilerExtensions = [];
    }
    if (A.contains && A.contains.includes("self")) {
      throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
    }
    A.classNameAliases = My(A.classNameAliases || {});
    return I(A);
  }
  function Z7A(A) {
    if (!A) {
      return false;
    }
    return A.endsWithParent || Z7A(A.starts);
  }
  function F49(A) {
    if (A.variants && !A.cachedVariants) {
      A.cachedVariants = A.variants.map(function (B) {
        return My(A, {
          variants: null
        }, B);
      });
    }
    if (A.cachedVariants) {
      return A.cachedVariants;
    }
    if (Z7A(A)) {
      return My(A, {
        starts: A.starts ? My(A.starts) : null
      });
    }
    if (Object.isFrozen(A)) {
      return My(A);
    }
    return A;
  }
  var V49 = "10.7.3";
  function K49(A) {
    return Boolean(A || A === "");
  }
  function H49(A) {
    let B = {
      props: ["language", "code", "autodetect"],
      data: function () {
        return {
          detectedLanguage: "",
          unknownLanguage: false
        };
      },
      computed: {
        className() {
          if (this.unknownLanguage) {
            return "";
          }
          return "hljs " + this.detectedLanguage;
        },
        highlighted() {
          if (!this.autoDetect && !A.getLanguage(this.language)) {
            console.warn(`The language "${this.language}" you specified could not be found.`);
            this.unknownLanguage = true;
            return Ki(this.code);
          }
          let Z = {};
          if (this.autoDetect) {
            Z = A.highlightAuto(this.code);
            this.detectedLanguage = Z.language;
          } else {
            Z = A.highlight(this.language, this.code, this.ignoreIllegals);
            this.detectedLanguage = this.language;
          }
          return Z.value;
        },
        autoDetect() {
          return !this.language || K49(this.autodetect);
        },
        ignoreIllegals() {
          return true;
        }
      },
      render(Z) {
        return Z("pre", {}, [Z("code", {
          class: this.className,
          domProps: {
            innerHTML: this.highlighted
          }
        })]);
      }
    };
    return {
      Component: B,
      VuePlugin: {
        install(Z) {
          Z.component("highlightjs", B);
        }
      }
    };
  }
  var z49 = {
    "after:highlightElement": ({
      el: A,
      result: B,
      text: Q
    }) => {
      let Z = l8A(A);
      if (!Z.length) {
        return;
      }
      let G = document.createElement("div");
      G.innerHTML = B.value;
      B.value = D49(Z, l8A(G), Q);
    }
  };
  function Ir1(A) {
    return A.nodeName.toLowerCase();
  }
  function l8A(A) {
    let B = [];
    (function Q(Z, G) {
      for (let Y = Z.firstChild; Y; Y = Y.nextSibling) {
        if (Y.nodeType === 3) {
          G += Y.nodeValue.length;
        } else if (Y.nodeType === 1) {
          B.push({
            event: "start",
            offset: G,
            node: Y
          });
          G = Q(Y, G);
          if (!Ir1(Y).match(/br|hr|img|input/)) {
            B.push({
              event: "stop",
              offset: G,
              node: Y
            });
          }
        }
      }
      return G;
    })(A, 0);
    return B;
  }
  function D49(A, B, Q) {
    let Z = 0;
    let G = "";
    let Y = [];
    function I() {
      if (!A.length || !B.length) {
        if (A.length) {
          return A;
        } else {
          return B;
        }
      }
      if (A[0].offset !== B[0].offset) {
        if (A[0].offset < B[0].offset) {
          return A;
        } else {
          return B;
        }
      }
      if (B[0].event === "start") {
        return A;
      } else {
        return B;
      }
    }
    function W(F) {
      function V(K) {
        return " " + K.nodeName + "=\"" + Ki(K.value) + "\"";
      }
      G += "<" + Ir1(F) + [].map.call(F.attributes, V).join("") + ">";
    }
    function J(F) {
      G += "</" + Ir1(F) + ">";
    }
    function X(F) {
      (F.event === "start" ? W : J)(F.node);
    }
    while (A.length || B.length) {
      let F = I();
      G += Ki(Q.substring(Z, F[0].offset));
      Z = F[0].offset;
      if (F === A) {
        Y.reverse().forEach(J);
        do {
          X(F.splice(0, 1)[0]);
          F = I();
        } while (F === A && F.length && F[0].offset === Z);
        Y.reverse().forEach(W);
      } else {
        if (F[0].event === "start") {
          Y.push(F[0].node);
        } else {
          Y.pop();
        }
        X(F.splice(0, 1)[0]);
      }
    }
    return G + Ki(Q.substr(Z));
  }
  var p8A = {};
  var Zr1 = A => {
    console.error(A);
  };
  var i8A = (A, ...B) => {
    console.log(`WARN: ${A}`, ...B);
  };
  var HC = (A, B) => {
    if (p8A[`${A}/${B}`]) {
      return;
    }
    console.log(`Deprecated as of ${A}. ${B}`);
    p8A[`${A}/${B}`] = true;
  };
  var Gr1 = Ki;
  var n8A = My;
  var a8A = Symbol("nomatch");
  function C49(A) {
    let B = Object.create(null);
    let Q = Object.create(null);
    let Z = [];
    let G = true;
    let Y = /(^(<[^>]+>|\t|)+|\n)/gm;
    let I = "Could not find the language '{}', did you forget to load/include a language module?";
    let W = {
      disableAutodetect: true,
      name: "Plain text",
      contains: []
    };
    let J = {
      noHighlightRe: /^(no-?highlight)$/i,
      languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
      classPrefix: "hljs-",
      tabReplace: null,
      useBR: false,
      languages: null,
      __emitter: o8A
    };
    function X(H1) {
      return J.noHighlightRe.test(H1);
    }
    function F(H1) {
      let m1 = H1.className + " ";
      m1 += H1.parentNode ? H1.parentNode.className : "";
      let k1 = J.languageDetectRe.exec(m1);
      if (k1) {
        let I0 = a(k1[1]);
        if (!I0) {
          i8A(I.replace("{}", k1[1]));
          i8A("Falling back to no-highlight mode for this block.", H1);
        }
        if (I0) {
          return k1[1];
        } else {
          return "no-highlight";
        }
      }
      return m1.split(/\s+/).find(I0 => X(I0) || a(I0));
    }
    function V(H1, m1, k1, I0) {
      let F0 = "";
      let H0 = "";
      if (typeof m1 === "object") {
        F0 = H1;
        k1 = m1.ignoreIllegals;
        H0 = m1.language;
        I0 = undefined;
      } else {
        HC("10.7.0", "highlight(lang, code, ...args) has been deprecated.");
        HC("10.7.0", `Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`);
        H0 = H1;
        F0 = m1;
      }
      let A1 = {
        code: F0,
        language: H0
      };
      Y0("before:highlight", A1);
      let G1 = A1.result ? A1.result : K(A1.language, A1.code, k1, I0);
      G1.code = A1.code;
      Y0("after:highlight", G1);
      return G1;
    }
    function K(H1, m1, k1, I0) {
      function F0(mA, Z2) {
        let B2 = C1.case_insensitive ? Z2[0].toLowerCase() : Z2[0];
        return Object.prototype.hasOwnProperty.call(mA.keywords, B2) && mA.keywords[B2];
      }
      function H0() {
        if (!T0.keywords) {
          MA.addText(FA);
          return;
        }
        let mA = 0;
        T0.keywordPatternRe.lastIndex = 0;
        let Z2 = T0.keywordPatternRe.exec(FA);
        let B2 = "";
        while (Z2) {
          B2 += FA.substring(mA, Z2.index);
          let F2 = F0(T0, Z2);
          if (F2) {
            let [bA, T2] = F2;
            MA.addText(B2);
            B2 = "";
            vA += T2;
            if (bA.startsWith("_")) {
              B2 += Z2[0];
            } else {
              let dB = C1.classNameAliases[bA] || bA;
              MA.addKeyword(Z2[0], dB);
            }
          } else {
            B2 += Z2[0];
          }
          mA = T0.keywordPatternRe.lastIndex;
          Z2 = T0.keywordPatternRe.exec(FA);
        }
        B2 += FA.substr(mA);
        MA.addText(B2);
      }
      function A1() {
        if (FA === "") {
          return;
        }
        let mA = null;
        if (typeof T0.subLanguage === "string") {
          if (!B[T0.subLanguage]) {
            MA.addText(FA);
            return;
          }
          mA = K(T0.subLanguage, FA, true, r0[T0.subLanguage]);
          r0[T0.subLanguage] = mA.top;
        } else {
          mA = z(FA, T0.subLanguage.length ? T0.subLanguage : null);
        }
        if (T0.relevance > 0) {
          vA += mA.relevance;
        }
        MA.addSublanguage(mA.emitter, mA.language);
      }
      function G1() {
        if (T0.subLanguage != null) {
          A1();
        } else {
          H0();
        }
        FA = "";
      }
      function F1(mA) {
        if (mA.className) {
          MA.openNode(C1.classNameAliases[mA.className] || mA.className);
        }
        T0 = Object.create(mA, {
          parent: {
            value: T0
          }
        });
        return T0;
      }
      function h1(mA, Z2, B2) {
        let F2 = x99(mA.endRe, B2);
        if (F2) {
          if (mA["on:end"]) {
            let bA = new Yr1(mA);
            mA["on:end"](Z2, bA);
            if (bA.isMatchIgnored) {
              F2 = false;
            }
          }
          if (F2) {
            while (mA.endsParent && mA.parent) {
              mA = mA.parent;
            }
            return mA;
          }
        }
        if (mA.endsWithParent) {
          return h1(mA.parent, Z2, B2);
        }
      }
      function N1(mA) {
        if (T0.matcher.regexIndex === 0) {
          FA += mA[0];
          return 1;
        } else {
          Q5 = true;
          return 0;
        }
      }
      function y1(mA) {
        let Z2 = mA[0];
        let B2 = mA.rule;
        let F2 = new Yr1(B2);
        let bA = [B2.__beforeBegin, B2["on:begin"]];
        for (let T2 of bA) {
          if (!T2) {
            continue;
          }
          T2(mA, F2);
          if (F2.isMatchIgnored) {
            return N1(Z2);
          }
        }
        if (B2 && B2.endSameAsBegin) {
          B2.endRe = j99(Z2);
        }
        if (B2.skip) {
          FA += Z2;
        } else {
          if (B2.excludeBegin) {
            FA += Z2;
          }
          G1();
          if (!B2.returnBegin && !B2.excludeBegin) {
            FA = Z2;
          }
        }
        F1(B2);
        if (B2.returnBegin) {
          return 0;
        } else {
          return Z2.length;
        }
      }
      function s1(mA) {
        let Z2 = mA[0];
        let B2 = m1.substr(mA.index);
        let F2 = h1(T0, mA, B2);
        if (!F2) {
          return a8A;
        }
        let bA = T0;
        if (bA.skip) {
          FA += Z2;
        } else {
          if (!bA.returnEnd && !bA.excludeEnd) {
            FA += Z2;
          }
          G1();
          if (bA.excludeEnd) {
            FA = Z2;
          }
        }
        do {
          if (T0.className) {
            MA.closeNode();
          }
          if (!T0.skip && !T0.subLanguage) {
            vA += T0.relevance;
          }
          T0 = T0.parent;
        } while (T0 !== F2.parent);
        if (F2.starts) {
          if (F2.endSameAsBegin) {
            F2.starts.endRe = F2.endRe;
          }
          F1(F2.starts);
        }
        if (bA.returnEnd) {
          return 0;
        } else {
          return Z2.length;
        }
      }
      function l1() {
        let mA = [];
        for (let Z2 = T0; Z2 !== C1; Z2 = Z2.parent) {
          if (Z2.className) {
            mA.unshift(Z2.className);
          }
        }
        mA.forEach(Z2 => MA.openNode(Z2));
      }
      let B0 = {};
      function $0(mA, Z2) {
        let B2 = Z2 && Z2[0];
        FA += mA;
        if (B2 == null) {
          G1();
          return 0;
        }
        if (B0.type === "begin" && Z2.type === "end" && B0.index === Z2.index && B2 === "") {
          FA += m1.slice(Z2.index, Z2.index + 1);
          if (!G) {
            let F2 = new Error("0 width match regex");
            F2.languageName = H1;
            F2.badRule = B0.rule;
            throw F2;
          }
          return 1;
        }
        B0 = Z2;
        if (Z2.type === "begin") {
          return y1(Z2);
        } else if (Z2.type === "illegal" && !k1) {
          let F2 = new Error("Illegal lexeme \"" + B2 + "\" for mode \"" + (T0.className || "<unnamed>") + "\"");
          F2.mode = T0;
          throw F2;
        } else if (Z2.type === "end") {
          let F2 = s1(Z2);
          if (F2 !== a8A) {
            return F2;
          }
        }
        if (Z2.type === "illegal" && B2 === "") {
          return 1;
        }
        if (QB > 100000 && QB > Z2.index * 3) {
          throw new Error("potential infinite loop, way more iterations than matches");
        }
        FA += B2;
        return B2.length;
      }
      let C1 = a(H1);
      if (!C1) {
        Zr1(I.replace("{}", H1));
        throw new Error("Unknown language: \"" + H1 + "\"");
      }
      let r1 = X49(C1, {
        plugins: Z
      });
      let f0 = "";
      let T0 = I0 || r1;
      let r0 = {};
      let MA = new J.__emitter(J);
      l1();
      let FA = "";
      let vA = 0;
      let fA = 0;
      let QB = 0;
      let Q5 = false;
      try {
        T0.matcher.considerAll();
        while (true) {
          QB++;
          if (Q5) {
            Q5 = false;
          } else {
            T0.matcher.considerAll();
          }
          T0.matcher.lastIndex = fA;
          let mA = T0.matcher.exec(m1);
          if (!mA) {
            break;
          }
          let Z2 = m1.substring(fA, mA.index);
          let B2 = $0(Z2, mA);
          fA = mA.index + B2;
        }
        $0(m1.substr(fA));
        MA.closeAllNodes();
        MA.finalize();
        f0 = MA.toHTML();
        return {
          relevance: Math.floor(vA),
          value: f0,
          language: H1,
          illegal: false,
          emitter: MA,
          top: T0
        };
      } catch (mA) {
        if (mA.message && mA.message.includes("Illegal")) {
          return {
            illegal: true,
            illegalBy: {
              msg: mA.message,
              context: m1.slice(fA - 100, fA + 100),
              mode: mA.mode
            },
            sofar: f0,
            relevance: 0,
            value: Gr1(m1),
            emitter: MA
          };
        } else if (G) {
          return {
            illegal: false,
            relevance: 0,
            value: Gr1(m1),
            emitter: MA,
            language: H1,
            top: T0,
            errorRaised: mA
          };
        } else {
          throw mA;
        }
      }
    }
    function H(H1) {
      let m1 = {
        relevance: 0,
        emitter: new J.__emitter(J),
        value: Gr1(H1),
        illegal: false,
        top: W
      };
      m1.emitter.addText(H1);
      return m1;
    }
    function z(H1, m1) {
      m1 = m1 || J.languages || Object.keys(B);
      let k1 = H(H1);
      let I0 = m1.filter(a).filter(I1).map(F1 => K(F1, H1, false));
      I0.unshift(k1);
      let F0 = I0.sort((F1, h1) => {
        if (F1.relevance !== h1.relevance) {
          return h1.relevance - F1.relevance;
        }
        if (F1.language && h1.language) {
          if (a(F1.language).supersetOf === h1.language) {
            return 1;
          } else if (a(h1.language).supersetOf === F1.language) {
            return -1;
          }
        }
        return 0;
      });
      let [H0, A1] = F0;
      let G1 = H0;
      G1.second_best = A1;
      return G1;
    }
    function D(H1) {
      if (!J.tabReplace && !J.useBR) {
        return H1;
      }
      return H1.replace(Y, m1 => {
        if (m1 === `
`) {
          if (J.useBR) {
            return "<br>";
          } else {
            return m1;
          }
        } else if (J.tabReplace) {
          return m1.replace(/\t/g, J.tabReplace);
        }
        return m1;
      });
    }
    function C(H1, m1, k1) {
      let I0 = m1 ? Q[m1] : k1;
      H1.classList.add("hljs");
      if (I0) {
        H1.classList.add(I0);
      }
    }
    let w = {
      "before:highlightElement": ({
        el: H1
      }) => {
        if (J.useBR) {
          H1.innerHTML = H1.innerHTML.replace(/\n/g, "").replace(/<br[ /]*>/g, `
`);
        }
      },
      "after:highlightElement": ({
        result: H1
      }) => {
        if (J.useBR) {
          H1.value = H1.value.replace(/\n/g, "<br>");
        }
      }
    };
    let L = /^(<[^>]+>|\t)+/gm;
    let N = {
      "after:highlightElement": ({
        result: H1
      }) => {
        if (J.tabReplace) {
          H1.value = H1.value.replace(L, m1 => m1.replace(/\t/g, J.tabReplace));
        }
      }
    };
    function T(H1) {
      let m1 = null;
      let k1 = F(H1);
      if (X(k1)) {
        return;
      }
      Y0("before:highlightElement", {
        el: H1,
        language: k1
      });
      m1 = H1;
      let I0 = m1.textContent;
      let F0 = k1 ? V(I0, {
        language: k1,
        ignoreIllegals: true
      }) : z(I0);
      Y0("after:highlightElement", {
        el: H1,
        result: F0,
        text: I0
      });
      H1.innerHTML = F0.value;
      C(H1, k1, F0.language);
      H1.result = {
        language: F0.language,
        re: F0.relevance,
        relavance: F0.relevance
      };
      if (F0.second_best) {
        H1.second_best = {
          language: F0.second_best.language,
          re: F0.second_best.relevance,
          relavance: F0.second_best.relevance
        };
      }
    }
    function M(H1) {
      if (H1.useBR) {
        HC("10.3.0", "'useBR' will be removed entirely in v11.0");
        HC("10.3.0", "Please see https://github.com/highlightjs/highlight.js/issues/2559");
      }
      J = n8A(J, H1);
    }
    let P = () => {
      if (P.called) {
        return;
      }
      P.called = true;
      HC("10.6.0", "initHighlighting() is deprecated.  Use highlightAll() instead.");
      document.querySelectorAll("pre code").forEach(T);
    };
    function _() {
      HC("10.6.0", "initHighlightingOnLoad() is deprecated.  Use highlightAll() instead.");
      b = true;
    }
    let b = false;
    function j() {
      if (document.readyState === "loading") {
        b = true;
        return;
      }
      document.querySelectorAll("pre code").forEach(T);
    }
    function l() {
      if (b) {
        j();
      }
    }
    if (typeof window !== "undefined" && window.addEventListener) {
      window.addEventListener("DOMContentLoaded", l, false);
    }
    function u(H1, m1) {
      let k1 = null;
      try {
        k1 = m1(A);
      } catch (I0) {
        Zr1("Language definition for '{}' could not be registered.".replace("{}", H1));
        if (!G) {
          throw I0;
        } else {
          Zr1(I0);
        }
        k1 = W;
      }
      if (!k1.name) {
        k1.name = H1;
      }
      B[H1] = k1;
      k1.rawDefinition = m1.bind(null, A);
      if (k1.aliases) {
        W1(k1.aliases, {
          languageName: H1
        });
      }
    }
    function o(H1) {
      delete B[H1];
      for (let m1 of Object.keys(Q)) {
        if (Q[m1] === H1) {
          delete Q[m1];
        }
      }
    }
    function m() {
      return Object.keys(B);
    }
    function S(H1) {
      HC("10.4.0", "requireLanguage will be removed entirely in v11.");
      HC("10.4.0", "Please see https://github.com/highlightjs/highlight.js/pull/2844");
      let m1 = a(H1);
      if (m1) {
        return m1;
      }
      throw new Error("The '{}' language is required, but not loaded.".replace("{}", H1));
    }
    function a(H1) {
      H1 = (H1 || "").toLowerCase();
      return B[H1] || B[Q[H1]];
    }
    function W1(H1, {
      languageName: m1
    }) {
      if (typeof H1 === "string") {
        H1 = [H1];
      }
      H1.forEach(k1 => {
        Q[k1.toLowerCase()] = m1;
      });
    }
    function I1(H1) {
      let m1 = a(H1);
      return m1 && !m1.disableAutodetect;
    }
    function P1(H1) {
      if (H1["before:highlightBlock"] && !H1["before:highlightElement"]) {
        H1["before:highlightElement"] = m1 => {
          H1["before:highlightBlock"](Object.assign({
            block: m1.el
          }, m1));
        };
      }
      if (H1["after:highlightBlock"] && !H1["after:highlightElement"]) {
        H1["after:highlightElement"] = m1 => {
          H1["after:highlightBlock"](Object.assign({
            block: m1.el
          }, m1));
        };
      }
    }
    function n1(H1) {
      P1(H1);
      Z.push(H1);
    }
    function Y0(H1, m1) {
      let k1 = H1;
      Z.forEach(function (I0) {
        if (I0[k1]) {
          I0[k1](m1);
        }
      });
    }
    function R0(H1) {
      HC("10.2.0", "fixMarkup will be removed entirely in v11.0");
      HC("10.2.0", "Please see https://github.com/highlightjs/highlight.js/issues/2534");
      return D(H1);
    }
    function q0(H1) {
      HC("10.7.0", "highlightBlock will be removed entirely in v12.0");
      HC("10.7.0", "Please use highlightElement now.");
      return T(H1);
    }
    Object.assign(A, {
      highlight: V,
      highlightAuto: z,
      highlightAll: j,
      fixMarkup: R0,
      highlightElement: T,
      highlightBlock: q0,
      configure: M,
      initHighlighting: P,
      initHighlightingOnLoad: _,
      registerLanguage: u,
      unregisterLanguage: o,
      listLanguages: m,
      getLanguage: a,
      registerAliases: W1,
      requireLanguage: S,
      autoDetection: I1,
      inherit: n8A,
      addPlugin: n1,
      vuePlugin: H49(A).VuePlugin
    });
    A.debugMode = function () {
      G = false;
    };
    A.safeMode = function () {
      G = true;
    };
    A.versionString = V49;
    for (let H1 in eH1) {
      if (typeof eH1[H1] === "object") {
        s8A(eH1[H1]);
      }
    }
    Object.assign(A, eH1);
    A.addPlugin(w);
    A.addPlugin(z49);
    A.addPlugin(N);
    return A;
  }
  var U49 = C49({});
  G7A.exports = U49;
}