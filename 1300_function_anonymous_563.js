(Y48, Es1) => {
  var gZ = X1("fs");
  var c29 = B5A();
  var l29 = G5A();
  var p29 = I5A();
  var EH1 = X1("util");
  var LJ;
  var wH1;
  if (typeof Symbol === "function" && typeof Symbol.for === "function") {
    LJ = Symbol.for("graceful-fs.queue");
    wH1 = Symbol.for("graceful-fs.previous");
  } else {
    LJ = "___graceful-fs.queue";
    wH1 = "___graceful-fs.previous";
  }
  function i29() {}
  function J5A(A, B) {
    Object.defineProperty(A, LJ, {
      get: function () {
        return B;
      }
    });
  }
  var lf = i29;
  if (EH1.debuglog) {
    lf = EH1.debuglog("gfs4");
  } else if (/\bgfs4\b/i.test(process.env.NODE_DEBUG || "")) {
    lf = function () {
      var A = EH1.format.apply(EH1, arguments);
      A = "GFS4: " + A.split(/\n/).join(`
GFS4: `);
      console.error(A);
    };
  }
  if (!gZ[LJ]) {
    Ds1 = global[LJ] || [];
    J5A(gZ, Ds1);
    gZ.close = function (A) {
      function B(Q, Z) {
        return A.call(gZ, Q, function (G) {
          if (!G) {
            W5A();
          }
          if (typeof Z === "function") {
            Z.apply(this, arguments);
          }
        });
      }
      Object.defineProperty(B, wH1, {
        value: A
      });
      return B;
    }(gZ.close);
    gZ.closeSync = function (A) {
      function B(Q) {
        A.apply(gZ, arguments);
        W5A();
      }
      Object.defineProperty(B, wH1, {
        value: A
      });
      return B;
    }(gZ.closeSync);
    if (/\bgfs4\b/i.test(process.env.NODE_DEBUG || "")) {
      process.on("exit", function () {
        lf(gZ[LJ]);
        X1("assert").equal(gZ[LJ].length, 0);
      });
    }
  }
  var Ds1;
  if (!global[LJ]) {
    J5A(global, gZ[LJ]);
  }
  Es1.exports = Cs1(p29(gZ));
  if (process.env.TEST_GRACEFUL_FS_GLOBAL_PATCH && !gZ.__patched) {
    Es1.exports = Cs1(gZ);
    gZ.__patched = true;
  }
  function Cs1(A) {
    c29(A);
    A.gracefulify = Cs1;
    A.createReadStream = M;
    A.createWriteStream = P;
    var B = A.readFile;
    A.readFile = Q;
    function Q(j, l, u) {
      if (typeof l === "function") {
        u = l;
        l = null;
      }
      return o(j, l, u);
      function o(m, S, a, W1) {
        return B(m, S, function (I1) {
          if (I1 && (I1.code === "EMFILE" || I1.code === "ENFILE")) {
            tp([o, [m, S, a], I1, W1 || Date.now(), Date.now()]);
          } else if (typeof a === "function") {
            a.apply(this, arguments);
          }
        });
      }
    }
    var Z = A.writeFile;
    A.writeFile = G;
    function G(j, l, u, o) {
      if (typeof u === "function") {
        o = u;
        u = null;
      }
      return m(j, l, u, o);
      function m(S, a, W1, I1, P1) {
        return Z(S, a, W1, function (n1) {
          if (n1 && (n1.code === "EMFILE" || n1.code === "ENFILE")) {
            tp([m, [S, a, W1, I1], n1, P1 || Date.now(), Date.now()]);
          } else if (typeof I1 === "function") {
            I1.apply(this, arguments);
          }
        });
      }
    }
    var Y = A.appendFile;
    if (Y) {
      A.appendFile = I;
    }
    function I(j, l, u, o) {
      if (typeof u === "function") {
        o = u;
        u = null;
      }
      return m(j, l, u, o);
      function m(S, a, W1, I1, P1) {
        return Y(S, a, W1, function (n1) {
          if (n1 && (n1.code === "EMFILE" || n1.code === "ENFILE")) {
            tp([m, [S, a, W1, I1], n1, P1 || Date.now(), Date.now()]);
          } else if (typeof I1 === "function") {
            I1.apply(this, arguments);
          }
        });
      }
    }
    var W = A.copyFile;
    if (W) {
      A.copyFile = J;
    }
    function J(j, l, u, o) {
      if (typeof u === "function") {
        o = u;
        u = 0;
      }
      return m(j, l, u, o);
      function m(S, a, W1, I1, P1) {
        return W(S, a, W1, function (n1) {
          if (n1 && (n1.code === "EMFILE" || n1.code === "ENFILE")) {
            tp([m, [S, a, W1, I1], n1, P1 || Date.now(), Date.now()]);
          } else if (typeof I1 === "function") {
            I1.apply(this, arguments);
          }
        });
      }
    }
    var X = A.readdir;
    A.readdir = V;
    var F = /^v[0-5]\./;
    function V(j, l, u) {
      if (typeof l === "function") {
        u = l;
        l = null;
      }
      var o = F.test(process.version) ? function S(a, W1, I1, P1) {
        return X(a, m(a, W1, I1, P1));
      } : function S(a, W1, I1, P1) {
        return X(a, W1, m(a, W1, I1, P1));
      };
      return o(j, l, u);
      function m(S, a, W1, I1) {
        return function (P1, n1) {
          if (P1 && (P1.code === "EMFILE" || P1.code === "ENFILE")) {
            tp([o, [S, a, W1], P1, I1 || Date.now(), Date.now()]);
          } else {
            if (n1 && n1.sort) {
              n1.sort();
            }
            if (typeof W1 === "function") {
              W1.call(this, P1, n1);
            }
          }
        };
      }
    }
    if (process.version.substr(0, 4) === "v0.8") {
      var K = l29(A);
      w = K.ReadStream;
      N = K.WriteStream;
    }
    var H = A.ReadStream;
    if (H) {
      w.prototype = Object.create(H.prototype);
      w.prototype.open = L;
    }
    var z = A.WriteStream;
    if (z) {
      N.prototype = Object.create(z.prototype);
      N.prototype.open = T;
    }
    Object.defineProperty(A, "ReadStream", {
      get: function () {
        return w;
      },
      set: function (j) {
        w = j;
      },
      enumerable: true,
      configurable: true
    });
    Object.defineProperty(A, "WriteStream", {
      get: function () {
        return N;
      },
      set: function (j) {
        N = j;
      },
      enumerable: true,
      configurable: true
    });
    var D = w;
    Object.defineProperty(A, "FileReadStream", {
      get: function () {
        return D;
      },
      set: function (j) {
        D = j;
      },
      enumerable: true,
      configurable: true
    });
    var C = N;
    Object.defineProperty(A, "FileWriteStream", {
      get: function () {
        return C;
      },
      set: function (j) {
        C = j;
      },
      enumerable: true,
      configurable: true
    });
    function w(j, l) {
      if (this instanceof w) {
        H.apply(this, arguments);
        return this;
      } else {
        return w.apply(Object.create(w.prototype), arguments);
      }
    }
    function L() {
      var j = this;
      b(j.path, j.flags, j.mode, function (l, u) {
        if (l) {
          if (j.autoClose) {
            j.destroy();
          }
          j.emit("error", l);
        } else {
          j.fd = u;
          j.emit("open", u);
          j.read();
        }
      });
    }
    function N(j, l) {
      if (this instanceof N) {
        z.apply(this, arguments);
        return this;
      } else {
        return N.apply(Object.create(N.prototype), arguments);
      }
    }
    function T() {
      var j = this;
      b(j.path, j.flags, j.mode, function (l, u) {
        if (l) {
          j.destroy();
          j.emit("error", l);
        } else {
          j.fd = u;
          j.emit("open", u);
        }
      });
    }
    function M(j, l) {
      return new A.ReadStream(j, l);
    }
    function P(j, l) {
      return new A.WriteStream(j, l);
    }
    var _ = A.open;
    A.open = b;
    function b(j, l, u, o) {
      if (typeof u === "function") {
        o = u;
        u = null;
      }
      return m(j, l, u, o);
      function m(S, a, W1, I1, P1) {
        return _(S, a, W1, function (n1, Y0) {
          if (n1 && (n1.code === "EMFILE" || n1.code === "ENFILE")) {
            tp([m, [S, a, W1, I1], n1, P1 || Date.now(), Date.now()]);
          } else if (typeof I1 === "function") {
            I1.apply(this, arguments);
          }
        });
      }
    }
    return A;
  }
  function tp(A) {
    lf("ENQUEUE", A[0].name, A[1]);
    gZ[LJ].push(A);
    Us1();
  }
  var $H1;
  function W5A() {
    var A = Date.now();
    for (var B = 0; B < gZ[LJ].length; ++B) {
      if (gZ[LJ][B].length > 2) {
        gZ[LJ][B][3] = A;
        gZ[LJ][B][4] = A;
      }
    }
    Us1();
  }
  function Us1() {
    clearTimeout($H1);
    $H1 = undefined;
    if (gZ[LJ].length === 0) {
      return;
    }
    var A = gZ[LJ].shift();
    var B = A[0];
    var Q = A[1];
    var Z = A[2];
    var G = A[3];
    var Y = A[4];
    if (G === undefined) {
      lf("RETRY", B.name, Q);
      B.apply(null, Q);
    } else if (Date.now() - G >= 60000) {
      lf("TIMEOUT", B.name, Q);
      var I = Q.pop();
      if (typeof I === "function") {
        I.call(null, Z);
      }
    } else {
      var W = Date.now() - Y;
      var J = Math.max(Y - G, 1);
      var X = Math.min(J * 1.2, 100);
      if (W >= X) {
        lf("RETRY", B.name, Q);
        B.apply(null, Q.concat([G]));
      } else {
        gZ[LJ].push(A);
      }
    }
    if ($H1 === undefined) {
      $H1 = setTimeout(Us1, 0);
    }
  }
}