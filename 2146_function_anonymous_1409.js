(wv8, IP2) => {
  var c16 = ZP2();
  var l16 = typeof process === "object" && process && typeof process.cwd === "function" ? process.cwd() : ".";
  var YP2 = [].concat(X1("module").builtinModules, "bootstrap_node", "node").map(A => new RegExp(`(?:\\((?:node:)?${A}(?:\\.js)?:\\d+:\\d+\\)$|^\\s*at (?:node:)?${A}(?:\\.js)?:\\d+:\\d+$)`));
  YP2.push(/\((?:node:)?internal\/[^:]+:\d+:\d+\)$/, /\s*at (?:node:)?internal\/[^:]+:\d+:\d+$/, /\/\.node-spawn-wrap-\w+-\w+\/node:\d+:\d+\)?$/);
  class eI0 {
    constructor(A) {
      A = {
        ignoredPackages: [],
        ...A
      };
      if ("internals" in A === false) {
        A.internals = eI0.nodeInternals();
      }
      if ("cwd" in A === false) {
        A.cwd = l16;
      }
      this._cwd = A.cwd.replace(/\\/g, "/");
      this._internals = [].concat(A.internals, p16(A.ignoredPackages));
      this._wrapCallSite = A.wrapCallSite || false;
    }
    static nodeInternals() {
      return [...YP2];
    }
    clean(A, B = 0) {
      B = " ".repeat(B);
      if (!Array.isArray(A)) {
        A = A.split(`
`);
      }
      if (!/^\s*at /.test(A[0]) && /^\s*at /.test(A[1])) {
        A = A.slice(1);
      }
      let Q = false;
      let Z = null;
      let G = [];
      A.forEach(Y => {
        Y = Y.replace(/\\/g, "/");
        if (this._internals.some(W => W.test(Y))) {
          return;
        }
        let I = /^\s*at /.test(Y);
        if (Q) {
          Y = Y.trimEnd().replace(/^(\s+)at /, "$1");
        } else {
          Y = Y.trim();
          if (I) {
            Y = Y.slice(3);
          }
        }
        Y = Y.replace(`${this._cwd}/`, "");
        if (Y) {
          if (I) {
            if (Z) {
              G.push(Z);
              Z = null;
            }
            G.push(Y);
          } else {
            Q = true;
            Z = Y;
          }
        }
      });
      return G.map(Y => `${B}${Y}
`).join("");
    }
    captureString(A, B = this.captureString) {
      if (typeof A === "function") {
        B = A;
        A = Infinity;
      }
      let {
        stackTraceLimit: Q
      } = Error;
      if (A) {
        Error.stackTraceLimit = A;
      }
      let Z = {};
      Error.captureStackTrace(Z, B);
      let {
        stack: G
      } = Z;
      Error.stackTraceLimit = Q;
      return this.clean(G);
    }
    capture(A, B = this.capture) {
      if (typeof A === "function") {
        B = A;
        A = Infinity;
      }
      let {
        prepareStackTrace: Q,
        stackTraceLimit: Z
      } = Error;
      Error.prepareStackTrace = (I, W) => {
        if (this._wrapCallSite) {
          return W.map(this._wrapCallSite);
        }
        return W;
      };
      if (A) {
        Error.stackTraceLimit = A;
      }
      let G = {};
      Error.captureStackTrace(G, B);
      let {
        stack: Y
      } = G;
      Object.assign(Error, {
        prepareStackTrace: Q,
        stackTraceLimit: Z
      });
      return Y;
    }
    at(A = this.at) {
      let [B] = this.capture(1, A);
      if (!B) {
        return {};
      }
      let Q = {
        line: B.getLineNumber(),
        column: B.getColumnNumber()
      };
      GP2(Q, B.getFileName(), this._cwd);
      if (B.isConstructor()) {
        Object.defineProperty(Q, "constructor", {
          value: true,
          configurable: true
        });
      }
      if (B.isEval()) {
        Q.evalOrigin = B.getEvalOrigin();
      }
      if (B.isNative()) {
        Q.native = true;
      }
      let Z;
      try {
        Z = B.getTypeName();
      } catch (I) {}
      if (Z && Z !== "Object" && Z !== "[object Object]") {
        Q.type = Z;
      }
      let G = B.getFunctionName();
      if (G) {
        Q.function = G;
      }
      let Y = B.getMethodName();
      if (Y && G !== Y) {
        Q.method = Y;
      }
      return Q;
    }
    parseLine(A) {
      let B = A && A.match(i16);
      if (!B) {
        return null;
      }
      let Q = B[1] === "new";
      let Z = B[2];
      let G = B[3];
      let Y = B[4];
      let I = Number(B[5]);
      let W = Number(B[6]);
      let J = B[7];
      let X = B[8];
      let F = B[9];
      let V = B[10] === "native";
      let K = B[11] === ")";
      let H;
      let z = {};
      if (X) {
        z.line = Number(X);
      }
      if (F) {
        z.column = Number(F);
      }
      if (K && J) {
        let D = 0;
        for (let C = J.length - 1; C > 0; C--) {
          if (J.charAt(C) === ")") {
            D++;
          } else if (J.charAt(C) === "(" && J.charAt(C - 1) === " ") {
            D--;
            if (D === -1 && J.charAt(C - 1) === " ") {
              let w = J.slice(0, C - 1);
              J = J.slice(C + 1);
              Z += ` (${w}`;
              break;
            }
          }
        }
      }
      if (Z) {
        let D = Z.match(n16);
        if (D) {
          Z = D[1];
          H = D[2];
        }
      }
      GP2(z, J, this._cwd);
      if (Q) {
        Object.defineProperty(z, "constructor", {
          value: true,
          configurable: true
        });
      }
      if (G) {
        z.evalOrigin = G;
        z.evalLine = I;
        z.evalColumn = W;
        z.evalFile = Y && Y.replace(/\\/g, "/");
      }
      if (V) {
        z.native = true;
      }
      if (Z) {
        z.function = Z;
      }
      if (H && Z !== H) {
        z.method = H;
      }
      return z;
    }
  }
  function GP2(A, B, Q) {
    if (B) {
      B = B.replace(/\\/g, "/");
      if (B.startsWith(`${Q}/`)) {
        B = B.slice(Q.length + 1);
      }
      A.file = B;
    }
  }
  function p16(A) {
    if (A.length === 0) {
      return [];
    }
    let B = A.map(Q => c16(Q));
    return new RegExp(`[/\\\\]node_modules[/\\\\](?:${B.join("|")})[/\\\\][^:]+:\\d+:\\d+`);
  }
  var i16 = new RegExp("^(?:\\s*at )?(?:(new) )?(?:(.*?) \\()?(?:eval at ([^ ]+) \\((.+?):(\\d+):(\\d+)\\), )?(?:(.+?):(\\d+):(\\d+)|(native))(\\)?)$");
  var n16 = /^(.*?) \[as (.*?)\]$/;
  IP2.exports = eI0;
}