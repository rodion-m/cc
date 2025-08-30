Ll0 => {
  var {
    _optionalChain: $qQ
  } = EA();
  Object.defineProperty(Ll0, "__esModule", {
    value: true
  });
  var YB1 = EA();
  var dl1 = EK();
  var wqQ = uj();
  class qV1 {
    static __initStatic() {
      this.id = "Mysql";
    }
    constructor() {
      this.name = qV1.id;
    }
    loadDependency() {
      return this._module = this._module || YB1.loadModule("mysql/lib/Connection.js");
    }
    setupOnce(A, B) {
      if (wqQ.shouldDisableAutoInstrumentation(B)) {
        if (dl1.DEBUG_BUILD) {
          YB1.logger.log("Mysql Integration is skipped because of instrumenter configuration.");
        }
        return;
      }
      let Q = this.loadDependency();
      if (!Q) {
        if (dl1.DEBUG_BUILD) {
          YB1.logger.error("Mysql Integration was unable to require `mysql` package.");
        }
        return;
      }
      let Z = undefined;
      try {
        Q.prototype.connect = new Proxy(Q.prototype.connect, {
          apply(I, W, J) {
            if (!Z) {
              Z = W.config;
            }
            return I.apply(W, J);
          }
        });
      } catch (I) {
        if (dl1.DEBUG_BUILD) {
          YB1.logger.error("Mysql Integration was unable to instrument `mysql` config.");
        }
      }
      function G() {
        if (!Z) {
          return {};
        }
        return {
          "server.address": Z.host,
          "server.port": Z.port,
          "db.user": Z.user
        };
      }
      function Y(I) {
        if (!I) {
          return;
        }
        let W = G();
        Object.keys(W).forEach(J => {
          I.setAttribute(J, W[J]);
        });
        I.end();
      }
      YB1.fill(Q, "createQuery", function (I) {
        return function (W, J, X) {
          let V = B().getScope().getSpan();
          let K = $qQ([V, "optionalAccess", z => z.startChild, "call", z => z({
            description: typeof W === "string" ? W : W.sql,
            op: "db",
            origin: "auto.db.mysql",
            data: {
              "db.system": "mysql"
            }
          })]);
          if (typeof X === "function") {
            return I.call(this, W, J, function (z, D, C) {
              Y(K);
              X(z, D, C);
            });
          }
          if (typeof J === "function") {
            return I.call(this, W, function (z, D, C) {
              Y(K);
              J(z, D, C);
            });
          }
          let H = I.call(this, W, J);
          H.on("end", () => {
            Y(K);
          });
          return H;
        };
      });
    }
  }
  qV1.__initStatic();
  Ll0.Mysql = qV1;
}