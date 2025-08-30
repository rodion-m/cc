(YM7, BjB) => {
  var sM = _4();
  b5();
  var db1 = null;
  if (sM.util.isNodejs && !sM.options.usePureJavaScript && !process.versions["node-webkit"]) {
    db1 = X1("crypto");
  }
  var GK5 = BjB.exports = sM.prng = sM.prng || {};
  GK5.create = function (A) {
    var B = {
      plugin: A,
      key: null,
      seed: null,
      time: null,
      reseeds: 0,
      generated: 0,
      keyBytes: ""
    };
    var Q = A.md;
    var Z = new Array(32);
    for (var G = 0; G < 32; ++G) {
      Z[G] = Q.create();
    }
    B.pools = Z;
    B.pool = 0;
    B.generate = function (X, F) {
      if (!F) {
        return B.generateSync(X);
      }
      var V = B.plugin.cipher;
      var K = B.plugin.increment;
      var H = B.plugin.formatKey;
      var z = B.plugin.formatSeed;
      var D = sM.util.createBuffer();
      B.key = null;
      C();
      function C(w) {
        if (w) {
          return F(w);
        }
        if (D.length() >= X) {
          return F(null, D.getBytes(X));
        }
        if (B.generated > 1048575) {
          B.key = null;
        }
        if (B.key === null) {
          return sM.util.nextTick(function () {
            Y(C);
          });
        }
        var L = V(B.key, B.seed);
        B.generated += L.length;
        D.putBytes(L);
        B.key = H(V(B.key, K(B.seed)));
        B.seed = z(V(B.key, B.seed));
        sM.util.setImmediate(C);
      }
    };
    B.generateSync = function (X) {
      var F = B.plugin.cipher;
      var V = B.plugin.increment;
      var K = B.plugin.formatKey;
      var H = B.plugin.formatSeed;
      B.key = null;
      var z = sM.util.createBuffer();
      while (z.length() < X) {
        if (B.generated > 1048575) {
          B.key = null;
        }
        if (B.key === null) {
          I();
        }
        var D = F(B.key, B.seed);
        B.generated += D.length;
        z.putBytes(D);
        B.key = K(F(B.key, V(B.seed)));
        B.seed = H(F(B.key, B.seed));
      }
      return z.getBytes(X);
    };
    function Y(X) {
      if (B.pools[0].messageLength >= 32) {
        W();
        return X();
      }
      var F = 32 - B.pools[0].messageLength << 5;
      B.seedFile(F, function (V, K) {
        if (V) {
          return X(V);
        }
        B.collect(K);
        W();
        X();
      });
    }
    function I() {
      if (B.pools[0].messageLength >= 32) {
        return W();
      }
      var X = 32 - B.pools[0].messageLength << 5;
      B.collect(B.seedFileSync(X));
      W();
    }
    function W() {
      B.reseeds = B.reseeds === 4294967295 ? 0 : B.reseeds + 1;
      var X = B.plugin.md.create();
      X.update(B.keyBytes);
      var F = 1;
      for (var V = 0; V < 32; ++V) {
        if (B.reseeds % F === 0) {
          X.update(B.pools[V].digest().getBytes());
          B.pools[V].start();
        }
        F = F << 1;
      }
      B.keyBytes = X.digest().getBytes();
      X.start();
      X.update(B.keyBytes);
      var K = X.digest().getBytes();
      B.key = B.plugin.formatKey(B.keyBytes);
      B.seed = B.plugin.formatSeed(K);
      B.generated = 0;
    }
    function J(X) {
      var F = null;
      var V = sM.util.globalScope;
      var K = V.crypto || V.msCrypto;
      if (K && K.getRandomValues) {
        F = function (M) {
          return K.getRandomValues(M);
        };
      }
      var H = sM.util.createBuffer();
      if (F) {
        while (H.length() < X) {
          var z = Math.max(1, Math.min(X - H.length(), 65536) / 4);
          var D = new Uint32Array(Math.floor(z));
          try {
            F(D);
            for (var C = 0; C < D.length; ++C) {
              H.putInt32(D[C]);
            }
          } catch (M) {
            if (typeof QuotaExceededError === "undefined" || !(M instanceof QuotaExceededError)) {
              throw M;
            }
          }
        }
      }
      if (H.length() < X) {
        var w;
        var L;
        var N;
        var T = Math.floor(Math.random() * 65536);
        while (H.length() < X) {
          L = (T & 65535) * 16807;
          w = (T >> 16) * 16807;
          L += (w & 32767) << 16;
          L += w >> 15;
          L = (L & 2147483647) + (L >> 31);
          T = L & 4294967295;
          for (var C = 0; C < 3; ++C) {
            N = T >>> (C << 3);
            N ^= Math.floor(Math.random() * 256);
            H.putByte(N & 255);
          }
        }
      }
      return H.getBytes(X);
    }
    if (db1) {
      B.seedFile = function (X, F) {
        db1.randomBytes(X, function (V, K) {
          if (V) {
            return F(V);
          }
          F(null, K.toString());
        });
      };
      B.seedFileSync = function (X) {
        return db1.randomBytes(X).toString();
      };
    } else {
      B.seedFile = function (X, F) {
        try {
          F(null, J(X));
        } catch (V) {
          F(V);
        }
      };
      B.seedFileSync = J;
    }
    B.collect = function (X) {
      var F = X.length;
      for (var V = 0; V < F; ++V) {
        B.pools[B.pool].update(X.substr(V, 1));
        B.pool = B.pool === 31 ? 0 : B.pool + 1;
      }
    };
    B.collectInt = function (X, F) {
      var V = "";
      for (var K = 0; K < F; K += 8) {
        V += String.fromCharCode(X >> K & 255);
      }
      B.collect(V);
    };
    B.registerWorker = function (X) {
      if (X === self) {
        B.seedFile = function (V, K) {
          function H(z) {
            var D = z.data;
            if (D.forge && D.forge.prng) {
              self.removeEventListener("message", H);
              K(D.forge.prng.err, D.forge.prng.bytes);
            }
          }
          self.addEventListener("message", H);
          self.postMessage({
            forge: {
              prng: {
                needed: V
              }
            }
          });
        };
      } else {
        function F(V) {
          var K = V.data;
          if (K.forge && K.forge.prng) {
            B.seedFile(K.forge.prng.needed, function (H, z) {
              X.postMessage({
                forge: {
                  prng: {
                    err: H,
                    bytes: z
                  }
                }
              });
            });
          }
        }
        X.addEventListener("message", F);
      }
    };
    return B;
  };
}