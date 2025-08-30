qv6 => {
  var fx = mk1();
  function Kv6(A) {
    var B = fx.spaceIndex(A);
    var Q;
    if (B === -1) {
      Q = A.slice(1, -1);
    } else {
      Q = A.slice(1, B + 1);
    }
    Q = fx.trim(Q).toLowerCase();
    if (Q.slice(0, 1) === "/") {
      Q = Q.slice(1);
    }
    if (Q.slice(-1) === "/") {
      Q = Q.slice(0, -1);
    }
    return Q;
  }
  function Hv6(A) {
    return A.slice(0, 2) === "</";
  }
  function zv6(A, B, Q) {
    var Z = "";
    var G = 0;
    var Y = false;
    var I = false;
    var W = 0;
    var J = A.length;
    var X = "";
    var F = "";
    A: for (W = 0; W < J; W++) {
      var V = A.charAt(W);
      if (Y === false) {
        if (V === "<") {
          Y = W;
          continue;
        }
      } else if (I === false) {
        if (V === "<") {
          Z += Q(A.slice(G, W));
          Y = W;
          G = W;
          continue;
        }
        if (V === ">" || W === J - 1) {
          Z += Q(A.slice(G, Y));
          F = A.slice(Y, W + 1);
          X = Kv6(F);
          Z += B(Y, Z.length, X, F, Hv6(F));
          G = W + 1;
          Y = false;
          continue;
        }
        if (V === "\"" || V === "'") {
          var K = 1;
          var H = A.charAt(W - K);
          while (H.trim() === "" || H === "=") {
            if (H === "=") {
              I = V;
              continue A;
            }
            H = A.charAt(W - ++K);
          }
        }
      } else if (V === I) {
        I = false;
        continue;
      }
    }
    if (G < J) {
      Z += Q(A.substr(G));
    }
    return Z;
  }
  var Dv6 = /[^a-zA-Z0-9\\_:.-]/gim;
  function Cv6(A, B) {
    var Q = 0;
    var Z = 0;
    var G = [];
    var Y = false;
    var I = A.length;
    function W(K, H) {
      K = fx.trim(K);
      K = K.replace(Dv6, "").toLowerCase();
      if (K.length < 1) {
        return;
      }
      var z = B(K, H || "");
      if (z) {
        G.push(z);
      }
    }
    for (var J = 0; J < I; J++) {
      var X = A.charAt(J);
      var F;
      var V;
      if (Y === false && X === "=") {
        Y = A.slice(Q, J);
        Q = J + 1;
        Z = A.charAt(Q) === "\"" || A.charAt(Q) === "'" ? Q : Ev6(A, J + 1);
        continue;
      }
      if (Y !== false) {
        if (J === Z) {
          V = A.indexOf(X, J + 1);
          if (V === -1) {
            break;
          } else {
            F = fx.trim(A.slice(Z + 1, V));
            W(Y, F);
            Y = false;
            J = V;
            Q = J + 1;
            continue;
          }
        }
      }
      if (/\s|\n|\t/.test(X)) {
        A = A.replace(/\s|\n|\t/g, " ");
        if (Y === false) {
          V = Uv6(A, J);
          if (V === -1) {
            F = fx.trim(A.slice(Q, J));
            W(F);
            Y = false;
            Q = J + 1;
            continue;
          } else {
            J = V - 1;
            continue;
          }
        } else {
          V = $v6(A, J - 1);
          if (V === -1) {
            F = fx.trim(A.slice(Q, J));
            F = nBB(F);
            W(Y, F);
            Y = false;
            Q = J + 1;
            continue;
          } else {
            continue;
          }
        }
      }
    }
    if (Q < A.length) {
      if (Y === false) {
        W(A.slice(Q));
      } else {
        W(Y, nBB(fx.trim(A.slice(Q))));
      }
    }
    return fx.trim(G.join(" "));
  }
  function Uv6(A, B) {
    for (; B < A.length; B++) {
      var Q = A[B];
      if (Q === " ") {
        continue;
      }
      if (Q === "=") {
        return B;
      }
      return -1;
    }
  }
  function Ev6(A, B) {
    for (; B < A.length; B++) {
      var Q = A[B];
      if (Q === " ") {
        continue;
      }
      if (Q === "'" || Q === "\"") {
        return B;
      }
      return -1;
    }
  }
  function $v6(A, B) {
    for (; B > 0; B--) {
      var Q = A[B];
      if (Q === " ") {
        continue;
      }
      if (Q === "=") {
        return B;
      }
      return -1;
    }
  }
  function wv6(A) {
    if (A[0] === "\"" && A[A.length - 1] === "\"" || A[0] === "'" && A[A.length - 1] === "'") {
      return true;
    } else {
      return false;
    }
  }
  function nBB(A) {
    if (wv6(A)) {
      return A.substr(1, A.length - 2);
    } else {
      return A;
    }
  }
  qv6.parseTag = zv6;
  qv6.parseAttr = Cv6;
}