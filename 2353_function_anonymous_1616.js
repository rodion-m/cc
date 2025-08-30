(pr8, Rr2) => {
  var Or2 = X1("child_process");
  var Nr2 = Or2.spawn;
  var dq6 = Or2.exec;
  Rr2.exports = function (A, B, Q) {
    if (typeof B === "function" && Q === undefined) {
      Q = B;
      B = undefined;
    }
    A = parseInt(A);
    if (Number.isNaN(A)) {
      if (Q) {
        return Q(new Error("pid must be a number"));
      } else {
        throw new Error("pid must be a number");
      }
    }
    var Z = {};
    var G = {};
    Z[A] = [];
    G[A] = 1;
    switch (process.platform) {
      case "win32":
        dq6("taskkill /pid " + A + " /T /F", Q);
        break;
      case "darwin":
        pK0(A, Z, G, function (Y) {
          return Nr2("pgrep", ["-P", Y]);
        }, function () {
          Lr2(Z, B, Q);
        });
        break;
      default:
        pK0(A, Z, G, function (Y) {
          return Nr2("ps", ["-o", "pid", "--no-headers", "--ppid", Y]);
        }, function () {
          Lr2(Z, B, Q);
        });
        break;
    }
  };
  function Lr2(A, B, Q) {
    var Z = {};
    try {
      Object.keys(A).forEach(function (G) {
        A[G].forEach(function (Y) {
          if (!Z[Y]) {
            Mr2(Y, B);
            Z[Y] = 1;
          }
        });
        if (!Z[G]) {
          Mr2(G, B);
          Z[G] = 1;
        }
      });
    } catch (G) {
      if (Q) {
        return Q(G);
      } else {
        throw G;
      }
    }
    if (Q) {
      return Q();
    }
  }
  function Mr2(A, B) {
    try {
      process.kill(parseInt(A, 10), B);
    } catch (Q) {
      if (Q.code !== "ESRCH") {
        throw Q;
      }
    }
  }
  function pK0(A, B, Q, Z, G) {
    var Y = Z(A);
    var I = "";
    Y.stdout.on("data", function (X) {
      var X = X.toString("ascii");
      I += X;
    });
    function W(J) {
      delete Q[A];
      if (J != 0) {
        if (Object.keys(Q).length == 0) {
          G();
        }
        return;
      }
      I.match(/\d+/g).forEach(function (X) {
        X = parseInt(X, 10);
        B[A].push(X);
        B[X] = [];
        Q[X] = 1;
        pK0(X, B, Q, Z, G);
      });
    }
    Y.on("close", W);
  }
}