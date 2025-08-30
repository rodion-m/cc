ql0 => {
  var {
    _optionalChain: dl
  } = EA();
  Object.defineProperty(ql0, "__esModule", {
    value: true
  });
  var cl = EA();
  var ml1 = EK();
  var UqQ = uj();
  class wV1 {
    static __initStatic() {
      this.id = "Postgres";
    }
    constructor(A = {}) {
      this.name = wV1.id;
      this._usePgNative = !!A.usePgNative;
      this._module = A.module;
    }
    loadDependency() {
      return this._module = this._module || cl.loadModule("pg");
    }
    setupOnce(A, B) {
      if (UqQ.shouldDisableAutoInstrumentation(B)) {
        if (ml1.DEBUG_BUILD) {
          cl.logger.log("Postgres Integration is skipped because of instrumenter configuration.");
        }
        return;
      }
      let Q = this.loadDependency();
      if (!Q) {
        if (ml1.DEBUG_BUILD) {
          cl.logger.error("Postgres Integration was unable to require `pg` package.");
        }
        return;
      }
      let Z = this._usePgNative ? dl([Q, "access", G => G.native, "optionalAccess", G => G.Client]) : Q.Client;
      if (!Z) {
        if (ml1.DEBUG_BUILD) {
          cl.logger.error("Postgres Integration was unable to access 'pg-native' bindings.");
        }
        return;
      }
      cl.fill(Z.prototype, "query", function (G) {
        return function (Y, I, W) {
          let X = B().getScope().getSpan();
          let F = {
            "db.system": "postgresql"
          };
          try {
            if (this.database) {
              F["db.name"] = this.database;
            }
            if (this.host) {
              F["server.address"] = this.host;
            }
            if (this.port) {
              F["server.port"] = this.port;
            }
            if (this.user) {
              F["db.user"] = this.user;
            }
          } catch (H) {}
          let V = dl([X, "optionalAccess", H => H.startChild, "call", H => H({
            description: typeof Y === "string" ? Y : Y.text,
            op: "db",
            origin: "auto.db.postgres",
            data: F
          })]);
          if (typeof W === "function") {
            return G.call(this, Y, I, function (H, z) {
              dl([V, "optionalAccess", D => D.end, "call", D => D()]);
              W(H, z);
            });
          }
          if (typeof I === "function") {
            return G.call(this, Y, function (H, z) {
              dl([V, "optionalAccess", D => D.end, "call", D => D()]);
              I(H, z);
            });
          }
          let K = typeof I !== "undefined" ? G.call(this, Y, I) : G.call(this, Y);
          if (cl.isThenable(K)) {
            return K.then(H => {
              dl([V, "optionalAccess", z => z.end, "call", z => z()]);
              return H;
            });
          }
          dl([V, "optionalAccess", H => H.end, "call", H => H()]);
          return K;
        };
      });
    }
  }
  wV1.__initStatic();
  ql0.Postgres = wV1;
}