(Q48, A5A) => {
  var Uy = X1("constants");
  var f29 = process.cwd;
  var CH1 = null;
  var h29 = process.env.GRACEFUL_FS_PLATFORM || process.platform;
  process.cwd = function () {
    if (!CH1) {
      CH1 = f29.call(process);
    }
    return CH1;
  };
  try {
    process.cwd();
  } catch (A) {}
  if (typeof process.chdir === "function") {
    UH1 = process.chdir;
    process.chdir = function (A) {
      CH1 = null;
      UH1.call(process, A);
    };
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(process.chdir, UH1);
    }
  }
  var UH1;
  A5A.exports = g29;
  function g29(A) {
    if (Uy.hasOwnProperty("O_SYMLINK") && process.version.match(/^v0\.6\.[0-2]|^v0\.5\./)) {
      B(A);
    }
    if (!A.lutimes) {
      Q(A);
    }
    A.chown = Y(A.chown);
    A.fchown = Y(A.fchown);
    A.lchown = Y(A.lchown);
    A.chmod = Z(A.chmod);
    A.fchmod = Z(A.fchmod);
    A.lchmod = Z(A.lchmod);
    A.chownSync = I(A.chownSync);
    A.fchownSync = I(A.fchownSync);
    A.lchownSync = I(A.lchownSync);
    A.chmodSync = G(A.chmodSync);
    A.fchmodSync = G(A.fchmodSync);
    A.lchmodSync = G(A.lchmodSync);
    A.stat = W(A.stat);
    A.fstat = W(A.fstat);
    A.lstat = W(A.lstat);
    A.statSync = J(A.statSync);
    A.fstatSync = J(A.fstatSync);
    A.lstatSync = J(A.lstatSync);
    if (A.chmod && !A.lchmod) {
      A.lchmod = function (F, V, K) {
        if (K) {
          process.nextTick(K);
        }
      };
      A.lchmodSync = function () {};
    }
    if (A.chown && !A.lchown) {
      A.lchown = function (F, V, K, H) {
        if (H) {
          process.nextTick(H);
        }
      };
      A.lchownSync = function () {};
    }
    if (h29 === "win32") {
      A.rename = typeof A.rename !== "function" ? A.rename : function (F) {
        function V(K, H, z) {
          var D = Date.now();
          var C = 0;
          F(K, H, function w(L) {
            if (L && (L.code === "EACCES" || L.code === "EPERM" || L.code === "EBUSY") && Date.now() - D < 60000) {
              setTimeout(function () {
                A.stat(H, function (N, T) {
                  if (N && N.code === "ENOENT") {
                    F(K, H, w);
                  } else {
                    z(L);
                  }
                });
              }, C);
              if (C < 100) {
                C += 10;
              }
              return;
            }
            if (z) {
              z(L);
            }
          });
        }
        if (Object.setPrototypeOf) {
          Object.setPrototypeOf(V, F);
        }
        return V;
      }(A.rename);
    }
    A.read = typeof A.read !== "function" ? A.read : function (F) {
      function V(K, H, z, D, C, w) {
        var L;
        if (w && typeof w === "function") {
          var N = 0;
          L = function (T, M, P) {
            if (T && T.code === "EAGAIN" && N < 10) {
              N++;
              return F.call(A, K, H, z, D, C, L);
            }
            w.apply(this, arguments);
          };
        }
        return F.call(A, K, H, z, D, C, L);
      }
      if (Object.setPrototypeOf) {
        Object.setPrototypeOf(V, F);
      }
      return V;
    }(A.read);
    A.readSync = typeof A.readSync !== "function" ? A.readSync : function (F) {
      return function (V, K, H, z, D) {
        var C = 0;
        while (true) {
          try {
            return F.call(A, V, K, H, z, D);
          } catch (w) {
            if (w.code === "EAGAIN" && C < 10) {
              C++;
              continue;
            }
            throw w;
          }
        }
      };
    }(A.readSync);
    function B(F) {
      F.lchmod = function (V, K, H) {
        F.open(V, Uy.O_WRONLY | Uy.O_SYMLINK, K, function (z, D) {
          if (z) {
            if (H) {
              H(z);
            }
            return;
          }
          F.fchmod(D, K, function (C) {
            F.close(D, function (w) {
              if (H) {
                H(C || w);
              }
            });
          });
        });
      };
      F.lchmodSync = function (V, K) {
        var H = F.openSync(V, Uy.O_WRONLY | Uy.O_SYMLINK, K);
        var z = true;
        var D;
        try {
          D = F.fchmodSync(H, K);
          z = false;
        } finally {
          if (z) {
            try {
              F.closeSync(H);
            } catch (C) {}
          } else {
            F.closeSync(H);
          }
        }
        return D;
      };
    }
    function Q(F) {
      if (Uy.hasOwnProperty("O_SYMLINK") && F.futimes) {
        F.lutimes = function (V, K, H, z) {
          F.open(V, Uy.O_SYMLINK, function (D, C) {
            if (D) {
              if (z) {
                z(D);
              }
              return;
            }
            F.futimes(C, K, H, function (w) {
              F.close(C, function (L) {
                if (z) {
                  z(w || L);
                }
              });
            });
          });
        };
        F.lutimesSync = function (V, K, H) {
          var z = F.openSync(V, Uy.O_SYMLINK);
          var D;
          var C = true;
          try {
            D = F.futimesSync(z, K, H);
            C = false;
          } finally {
            if (C) {
              try {
                F.closeSync(z);
              } catch (w) {}
            } else {
              F.closeSync(z);
            }
          }
          return D;
        };
      } else if (F.futimes) {
        F.lutimes = function (V, K, H, z) {
          if (z) {
            process.nextTick(z);
          }
        };
        F.lutimesSync = function () {};
      }
    }
    function Z(F) {
      if (!F) {
        return F;
      }
      return function (V, K, H) {
        return F.call(A, V, K, function (z) {
          if (X(z)) {
            z = null;
          }
          if (H) {
            H.apply(this, arguments);
          }
        });
      };
    }
    function G(F) {
      if (!F) {
        return F;
      }
      return function (V, K) {
        try {
          return F.call(A, V, K);
        } catch (H) {
          if (!X(H)) {
            throw H;
          }
        }
      };
    }
    function Y(F) {
      if (!F) {
        return F;
      }
      return function (V, K, H, z) {
        return F.call(A, V, K, H, function (D) {
          if (X(D)) {
            D = null;
          }
          if (z) {
            z.apply(this, arguments);
          }
        });
      };
    }
    function I(F) {
      if (!F) {
        return F;
      }
      return function (V, K, H) {
        try {
          return F.call(A, V, K, H);
        } catch (z) {
          if (!X(z)) {
            throw z;
          }
        }
      };
    }
    function W(F) {
      if (!F) {
        return F;
      }
      return function (V, K, H) {
        if (typeof K === "function") {
          H = K;
          K = null;
        }
        function z(D, C) {
          if (C) {
            if (C.uid < 0) {
              C.uid += 4294967296;
            }
            if (C.gid < 0) {
              C.gid += 4294967296;
            }
          }
          if (H) {
            H.apply(this, arguments);
          }
        }
        if (K) {
          return F.call(A, V, K, z);
        } else {
          return F.call(A, V, z);
        }
      };
    }
    function J(F) {
      if (!F) {
        return F;
      }
      return function (V, K) {
        var H = K ? F.call(A, V, K) : F.call(A, V);
        if (H) {
          if (H.uid < 0) {
            H.uid += 4294967296;
          }
          if (H.gid < 0) {
            H.gid += 4294967296;
          }
        }
        return H;
      };
    }
    function X(F) {
      if (!F) {
        return true;
      }
      if (F.code === "ENOSYS") {
        return true;
      }
      var V = !process.getuid || process.getuid() !== 0;
      if (V) {
        if (F.code === "EINVAL" || F.code === "EPERM") {
          return true;
        }
      }
      return false;
    }
  }
}