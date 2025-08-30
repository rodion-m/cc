function wZ1(A, B, Q, Z, G, Y, I) {
  if (!I) {
    I = {};
  }
  if (typeof I === "function") {
    I = {
      callback: I
    };
  }
  if (typeof I.context === "undefined") {
    I.context = 4;
  }
  if (I.newlineIsToken) {
    throw new Error("newlineIsToken may not be used with patch-generation functions, only with diffing functions");
  }
  if (!I.callback) {
    return X(a1B(Q, Z, I));
  } else {
    var W = I;
    var J = W.callback;
    a1B(Q, Z, r1B(r1B({}, I), {}, {
      callback: function F(V) {
        var K = X(V);
        J(K);
      }
    }));
  }
  function X(F) {
    if (!F) {
      return;
    }
    F.push({
      value: "",
      lines: []
    });
    function V(b) {
      return b.map(function (j) {
        return " " + j;
      });
    }
    var K = [];
    var H = 0;
    var z = 0;
    var D = [];
    var C = 1;
    var w = 1;
    var L = function b() {
      var j = F[N];
      var l = j.lines || Nj6(j.value);
      j.lines = l;
      if (j.added || j.removed) {
        var u;
        if (!H) {
          var o = F[N - 1];
          H = C;
          z = w;
          if (o) {
            D = I.context > 0 ? V(o.lines.slice(-I.context)) : [];
            H -= D.length;
            z -= D.length;
          }
        }
        (u = D).push.apply(u, zz0(l.map(function (I1) {
          return (j.added ? "+" : "-") + I1;
        })));
        if (j.added) {
          w += l.length;
        } else {
          C += l.length;
        }
      } else {
        if (H) {
          if (l.length <= I.context * 2 && N < F.length - 2) {
            var m;
            (m = D).push.apply(m, zz0(V(l)));
          } else {
            var S;
            var a = Math.min(l.length, I.context);
            (S = D).push.apply(S, zz0(V(l.slice(0, a))));
            var W1 = {
              oldStart: H,
              oldLines: C - H + a,
              newStart: z,
              newLines: w - z + a,
              lines: D
            };
            K.push(W1);
            H = 0;
            z = 0;
            D = [];
          }
        }
        C += l.length;
        w += l.length;
      }
    };
    for (var N = 0; N < F.length; N++) {
      L();
    }
    for (var T = 0, M = K; T < M.length; T++) {
      var P = M[T];
      for (var _ = 0; _ < P.lines.length; _++) {
        if (P.lines[_].endsWith(`
`)) {
          P.lines[_] = P.lines[_].slice(0, -1);
        } else {
          P.lines.splice(_ + 1, 0, "\\ No newline at end of file");
          _++;
        }
      }
    }
    return {
      oldFileName: A,
      newFileName: B,
      oldHeader: G,
      newHeader: Y,
      hunks: K
    };
  }
}