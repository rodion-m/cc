(IM7, TL0) => {
  var tW = _4();
  Ov();
  OL0();
  RL0();
  b5();
  (function () {
    if (tW.random && tW.random.getBytes) {
      TL0.exports = tW.random;
      return;
    }
    (function (A) {
      var B = {};
      var Q = new Array(4);
      var Z = tW.util.createBuffer();
      B.formatKey = function (V) {
        var K = tW.util.createBuffer(V);
        V = new Array(4);
        V[0] = K.getInt32();
        V[1] = K.getInt32();
        V[2] = K.getInt32();
        V[3] = K.getInt32();
        return tW.aes._expandKey(V, false);
      };
      B.formatSeed = function (V) {
        var K = tW.util.createBuffer(V);
        V = new Array(4);
        V[0] = K.getInt32();
        V[1] = K.getInt32();
        V[2] = K.getInt32();
        V[3] = K.getInt32();
        return V;
      };
      B.cipher = function (V, K) {
        tW.aes._updateBlock(V, K, Q, false);
        Z.putInt32(Q[0]);
        Z.putInt32(Q[1]);
        Z.putInt32(Q[2]);
        Z.putInt32(Q[3]);
        return Z.getBytes();
      };
      B.increment = function (V) {
        ++V[3];
        return V;
      };
      B.md = tW.md.sha256;
      function G() {
        var V = tW.prng.create(B);
        V.getBytes = function (K, H) {
          return V.generate(K, H);
        };
        V.getBytesSync = function (K) {
          return V.generate(K);
        };
        return V;
      }
      var Y = G();
      var I = null;
      var W = tW.util.globalScope;
      var J = W.crypto || W.msCrypto;
      if (J && J.getRandomValues) {
        I = function (V) {
          return J.getRandomValues(V);
        };
      }
      if (tW.options.usePureJavaScript || !tW.util.isNodejs && !I) {
        if (typeof window === "undefined" || window.document === undefined) ;
        Y.collectInt(+new Date(), 32);
        if (typeof navigator !== "undefined") {
          var X = "";
          for (var F in navigator) {
            try {
              if (typeof navigator[F] == "string") {
                X += navigator[F];
              }
            } catch (V) {}
          }
          Y.collect(X);
          X = null;
        }
        if (A) {
          A().mousemove(function (V) {
            Y.collectInt(V.clientX, 16);
            Y.collectInt(V.clientY, 16);
          });
          A().keypress(function (V) {
            Y.collectInt(V.charCode, 8);
          });
        }
      }
      if (!tW.random) {
        tW.random = Y;
      } else {
        for (var F in Y) {
          tW.random[F] = Y[F];
        }
      }
      tW.random.createInstance = G;
      TL0.exports = tW.random;
    })(typeof jQuery !== "undefined" ? jQuery : null);
  })();
}