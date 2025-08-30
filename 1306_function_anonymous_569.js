(XB9, XQ1) => {
  var ZB9 = X1("path");
  var Ts1 = $s1();
  var GB9 = K5A();
  var YB9 = z5A();
  var U5A = C5A();
  var MR = {};
  function JQ1(A, B) {
    return B.lockfilePath || `${A}.lock`;
  }
  function Ps1(A, B, Q) {
    if (!B.realpath) {
      return Q(null, ZB9.resolve(A));
    }
    B.fs.realpath(A, Q);
  }
  function Rs1(A, B, Q) {
    let Z = JQ1(A, B);
    B.fs.mkdir(Z, G => {
      if (!G) {
        return U5A.probe(Z, B.fs, (Y, I, W) => {
          if (Y) {
            B.fs.rmdir(Z, () => {});
            return Q(Y);
          }
          Q(null, I, W);
        });
      }
      if (G.code !== "EEXIST") {
        return Q(G);
      }
      if (B.stale <= 0) {
        return Q(Object.assign(new Error("Lock file is already being held"), {
          code: "ELOCKED",
          file: A
        }));
      }
      B.fs.stat(Z, (Y, I) => {
        if (Y) {
          if (Y.code === "ENOENT") {
            return Rs1(A, {
              ...B,
              stale: 0
            }, Q);
          }
          return Q(Y);
        }
        if (!E5A(I, B)) {
          return Q(Object.assign(new Error("Lock file is already being held"), {
            code: "ELOCKED",
            file: A
          }));
        }
        $5A(A, B, W => {
          if (W) {
            return Q(W);
          }
          Rs1(A, {
            ...B,
            stale: 0
          }, Q);
        });
      });
    });
  }
  function E5A(A, B) {
    return A.mtime.getTime() < Date.now() - B.stale;
  }
  function $5A(A, B, Q) {
    B.fs.rmdir(JQ1(A, B), Z => {
      if (Z && Z.code !== "ENOENT") {
        return Q(Z);
      }
      Q();
    });
  }
  function MH1(A, B) {
    let Q = MR[A];
    if (Q.updateTimeout) {
      return;
    }
    Q.updateDelay = Q.updateDelay || B.update;
    Q.updateTimeout = setTimeout(() => {
      Q.updateTimeout = null;
      B.fs.stat(Q.lockfilePath, (Z, G) => {
        let Y = Q.lastUpdate + B.stale < Date.now();
        if (Z) {
          if (Z.code === "ENOENT" || Y) {
            return Os1(A, Q, Object.assign(Z, {
              code: "ECOMPROMISED"
            }));
          }
          Q.updateDelay = 1000;
          return MH1(A, B);
        }
        if (Q.mtime.getTime() !== G.mtime.getTime()) {
          return Os1(A, Q, Object.assign(new Error("Unable to update lock within the stale threshold"), {
            code: "ECOMPROMISED"
          }));
        }
        let W = U5A.getMtime(Q.mtimePrecision);
        B.fs.utimes(Q.lockfilePath, W, W, J => {
          let X = Q.lastUpdate + B.stale < Date.now();
          if (Q.released) {
            return;
          }
          if (J) {
            if (J.code === "ENOENT" || X) {
              return Os1(A, Q, Object.assign(J, {
                code: "ECOMPROMISED"
              }));
            }
            Q.updateDelay = 1000;
            return MH1(A, B);
          }
          Q.mtime = W;
          Q.lastUpdate = Date.now();
          Q.updateDelay = null;
          MH1(A, B);
        });
      });
    }, Q.updateDelay);
    if (Q.updateTimeout.unref) {
      Q.updateTimeout.unref();
    }
  }
  function Os1(A, B, Q) {
    B.released = true;
    if (B.updateTimeout) {
      clearTimeout(B.updateTimeout);
    }
    if (MR[A] === B) {
      delete MR[A];
    }
    B.options.onCompromised(Q);
  }
  function IB9(A, B, Q) {
    B = {
      stale: 10000,
      update: null,
      realpath: true,
      retries: 0,
      fs: Ts1,
      onCompromised: Z => {
        throw Z;
      },
      ...B
    };
    B.retries = B.retries || 0;
    B.retries = typeof B.retries === "number" ? {
      retries: B.retries
    } : B.retries;
    B.stale = Math.max(B.stale || 0, 2000);
    B.update = B.update == null ? B.stale / 2 : B.update || 0;
    B.update = Math.max(Math.min(B.update, B.stale / 2), 1000);
    Ps1(A, B, (Z, G) => {
      if (Z) {
        return Q(Z);
      }
      let Y = GB9.operation(B.retries);
      Y.attempt(() => {
        Rs1(G, B, (I, W, J) => {
          if (Y.retry(I)) {
            return;
          }
          if (I) {
            return Q(Y.mainError());
          }
          let X = MR[G] = {
            lockfilePath: JQ1(G, B),
            mtime: W,
            mtimePrecision: J,
            options: B,
            lastUpdate: Date.now()
          };
          MH1(G, B);
          Q(null, F => {
            if (X.released) {
              return F && F(Object.assign(new Error("Lock is already released"), {
                code: "ERELEASED"
              }));
            }
            w5A(G, {
              ...B,
              realpath: false
            }, F);
          });
        });
      });
    });
  }
  function w5A(A, B, Q) {
    B = {
      fs: Ts1,
      realpath: true,
      ...B
    };
    Ps1(A, B, (Z, G) => {
      if (Z) {
        return Q(Z);
      }
      let Y = MR[G];
      if (!Y) {
        return Q(Object.assign(new Error("Lock is not acquired/owned by you"), {
          code: "ENOTACQUIRED"
        }));
      }
      if (Y.updateTimeout) {
        clearTimeout(Y.updateTimeout);
      }
      Y.released = true;
      delete MR[G];
      $5A(G, B, Q);
    });
  }
  function WB9(A, B, Q) {
    B = {
      stale: 10000,
      realpath: true,
      fs: Ts1,
      ...B
    };
    B.stale = Math.max(B.stale || 0, 2000);
    Ps1(A, B, (Z, G) => {
      if (Z) {
        return Q(Z);
      }
      B.fs.stat(JQ1(G, B), (Y, I) => {
        if (Y) {
          if (Y.code === "ENOENT") {
            return Q(null, false);
          } else {
            return Q(Y);
          }
        }
        return Q(null, !E5A(I, B));
      });
    });
  }
  function JB9() {
    return MR;
  }
  YB9(() => {
    for (let A in MR) {
      let B = MR[A].options;
      try {
        B.fs.rmdirSync(JQ1(A, B));
      } catch (Q) {}
    }
  });
  XB9.lock = IB9;
  XB9.unlock = w5A;
  XB9.check = WB9;
  XB9.getLocks = JB9;
}