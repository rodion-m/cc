vl0 => {
  var {
    _optionalChain: ll1
  } = EA();
  Object.defineProperty(vl0, "__esModule", {
    value: true
  });
  var gX = EA();
  var OV1 = EK();
  var _qQ = uj();
  class RV1 {
    static __initStatic() {
      this.id = "Apollo";
    }
    constructor(A = {
      useNestjs: false
    }) {
      this.name = RV1.id;
      this._useNest = !!A.useNestjs;
    }
    loadDependency() {
      if (this._useNest) {
        this._module = this._module || gX.loadModule("@nestjs/graphql");
      } else {
        this._module = this._module || gX.loadModule("apollo-server-core");
      }
      return this._module;
    }
    setupOnce(A, B) {
      if (_qQ.shouldDisableAutoInstrumentation(B)) {
        if (OV1.DEBUG_BUILD) {
          gX.logger.log("Apollo Integration is skipped because of instrumenter configuration.");
        }
        return;
      }
      if (this._useNest) {
        let Q = this.loadDependency();
        if (!Q) {
          if (OV1.DEBUG_BUILD) {
            gX.logger.error("Apollo-NestJS Integration was unable to require @nestjs/graphql package.");
          }
          return;
        }
        gX.fill(Q.GraphQLFactory.prototype, "mergeWithSchema", function (Z) {
          return function (...G) {
            gX.fill(this.resolversExplorerService, "explore", function (Y) {
              return function () {
                let I = gX.arrayify(Y.call(this));
                return xl0(I, B);
              };
            });
            return Z.call(this, ...G);
          };
        });
      } else {
        let Q = this.loadDependency();
        if (!Q) {
          if (OV1.DEBUG_BUILD) {
            gX.logger.error("Apollo Integration was unable to require apollo-server-core package.");
          }
          return;
        }
        gX.fill(Q.ApolloServerBase.prototype, "constructSchema", function (Z) {
          return function () {
            if (!this.config.resolvers) {
              if (OV1.DEBUG_BUILD) {
                if (this.config.schema) {
                  gX.logger.warn("Apollo integration is not able to trace `ApolloServer` instances constructed via `schema` property.If you are using NestJS with Apollo, please use `Sentry.Integrations.Apollo({ useNestjs: true })` instead.");
                  gX.logger.warn();
                } else if (this.config.modules) {
                  gX.logger.warn("Apollo integration is not able to trace `ApolloServer` instances constructed via `modules` property.");
                }
                gX.logger.error("Skipping tracing as no resolvers found on the `ApolloServer` instance.");
              }
              return Z.call(this);
            }
            let G = gX.arrayify(this.config.resolvers);
            this.config.resolvers = xl0(G, B);
            return Z.call(this);
          };
        });
      }
    }
  }
  RV1.__initStatic();
  function xl0(A, B) {
    return A.map(Q => {
      Object.keys(Q).forEach(Z => {
        Object.keys(Q[Z]).forEach(G => {
          if (typeof Q[Z][G] !== "function") {
            return;
          }
          xqQ(Q, Z, G, B);
        });
      });
      return Q;
    });
  }
  function xqQ(A, B, Q, Z) {
    gX.fill(A[B], Q, function (G) {
      return function (...Y) {
        let W = Z().getScope().getSpan();
        let J = ll1([W, "optionalAccess", F => F.startChild, "call", F => F({
          description: `${B}.${Q}`,
          op: "graphql.resolve",
          origin: "auto.graphql.apollo"
        })]);
        let X = G.call(this, ...Y);
        if (gX.isThenable(X)) {
          return X.then(F => {
            ll1([J, "optionalAccess", V => V.end, "call", V => V()]);
            return F;
          });
        }
        ll1([J, "optionalAccess", F => F.end, "call", F => F()]);
        return X;
      };
    });
  }
  vl0.Apollo = RV1;
}