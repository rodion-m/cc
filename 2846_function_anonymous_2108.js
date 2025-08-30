(VM7, vL0) => {
  var Pv = _4();
  b5();
  iY1();
  HE();
  (function () {
    if (Pv.prime) {
      vL0.exports = Pv.prime;
      return;
    }
    var A = vL0.exports = Pv.prime = Pv.prime || {};
    var B = Pv.jsbn.BigInteger;
    var Q = [6, 4, 2, 4, 2, 4, 6, 2];
    var Z = new B(null);
    Z.fromInt(30);
    function G(V, K) {
      return V | K;
    }
    A.generateProbablePrime = function (V, K, H) {
      if (typeof K === "function") {
        H = K;
        K = {};
      }
      K = K || {};
      var z = K.algorithm || "PRIMEINC";
      if (typeof z === "string") {
        z = {
          name: z
        };
      }
      z.options = z.options || {};
      var D = K.prng || Pv.random;
      var C = {
        nextBytes: function (w) {
          var L = D.getBytesSync(w.length);
          for (var N = 0; N < w.length; ++N) {
            w[N] = L.charCodeAt(N);
          }
        }
      };
      if (z.name === "PRIMEINC") {
        return Y(V, C, z.options, H);
      }
      throw new Error("Invalid prime generation algorithm: " + z.name);
    };
    function Y(V, K, H, z) {
      if ("workers" in H) {
        return J(V, K, H, z);
      }
      return I(V, K, H, z);
    }
    function I(V, K, H, z) {
      var D = X(V, K);
      var C = 0;
      var w = F(D.bitLength());
      if ("millerRabinTests" in H) {
        w = H.millerRabinTests;
      }
      var L = 10;
      if ("maxBlockTime" in H) {
        L = H.maxBlockTime;
      }
      W(D, V, K, C, w, L, z);
    }
    function W(V, K, H, z, D, C, w) {
      var L = +new Date();
      do {
        if (V.bitLength() > K) {
          V = X(K, H);
        }
        if (V.isProbablePrime(D)) {
          return w(null, V);
        }
        V.dAddOffset(Q[z++ % 8], 0);
      } while (C < 0 || +new Date() - L < C);
      Pv.util.setImmediate(function () {
        W(V, K, H, z, D, C, w);
      });
    }
    function J(V, K, H, z) {
      if (typeof Worker === "undefined") {
        return I(V, K, H, z);
      }
      var D = X(V, K);
      var C = H.workers;
      var w = H.workLoad || 100;
      var L = w * 30 / 8;
      var N = H.workerScript || "forge/prime.worker.js";
      if (C === -1) {
        return Pv.util.estimateCores(function (M, P) {
          if (M) {
            P = 2;
          }
          C = P - 1;
          T();
        });
      }
      T();
      function T() {
        C = Math.max(1, C);
        var M = [];
        for (var P = 0; P < C; ++P) {
          M[P] = new Worker(N);
        }
        var _ = C;
        for (var P = 0; P < C; ++P) {
          M[P].addEventListener("message", j);
        }
        var b = false;
        function j(l) {
          if (b) {
            return;
          }
          --_;
          var u = l.data;
          if (u.found) {
            for (var o = 0; o < M.length; ++o) {
              M[o].terminate();
            }
            b = true;
            return z(null, new B(u.prime, 16));
          }
          if (D.bitLength() > V) {
            D = X(V, K);
          }
          var m = D.toString(16);
          l.target.postMessage({
            hex: m,
            workLoad: w
          });
          D.dAddOffset(L, 0);
        }
      }
    }
    function X(V, K) {
      var H = new B(V, K);
      var z = V - 1;
      if (!H.testBit(z)) {
        H.bitwiseTo(B.ONE.shiftLeft(z), G, H);
      }
      H.dAddOffset(31 - H.mod(Z).byteValue(), 0);
      return H;
    }
    function F(V) {
      if (V <= 100) {
        return 27;
      }
      if (V <= 150) {
        return 18;
      }
      if (V <= 200) {
        return 15;
      }
      if (V <= 250) {
        return 12;
      }
      if (V <= 300) {
        return 9;
      }
      if (V <= 350) {
        return 8;
      }
      if (V <= 400) {
        return 7;
      }
      if (V <= 500) {
        return 6;
      }
      if (V <= 600) {
        return 5;
      }
      if (V <= 800) {
        return 4;
      }
      if (V <= 1250) {
        return 3;
      }
      return 2;
    }
  })();
}