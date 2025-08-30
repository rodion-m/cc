kl0 => {
  var {
    _optionalChain: ll
  } = EA();
  Object.defineProperty(kl0, "__esModule", {
    value: true
  });
  var WB1 = EA();
  var yl0 = EK();
  var yqQ = uj();
  class MV1 {
    static __initStatic() {
      this.id = "GraphQL";
    }
    constructor() {
      this.name = MV1.id;
    }
    loadDependency() {
      return this._module = this._module || WB1.loadModule("graphql/execution/execute.js");
    }
    setupOnce(A, B) {
      if (yqQ.shouldDisableAutoInstrumentation(B)) {
        if (yl0.DEBUG_BUILD) {
          WB1.logger.log("GraphQL Integration is skipped because of instrumenter configuration.");
        }
        return;
      }
      let Q = this.loadDependency();
      if (!Q) {
        if (yl0.DEBUG_BUILD) {
          WB1.logger.error("GraphQL Integration was unable to require graphql/execution package.");
        }
        return;
      }
      WB1.fill(Q, "execute", function (Z) {
        return function (...G) {
          let Y = B().getScope();
          let I = Y.getSpan();
          let W = ll([I, "optionalAccess", X => X.startChild, "call", X => X({
            description: "execute",
            op: "graphql.execute",
            origin: "auto.graphql.graphql"
          })]);
          ll([Y, "optionalAccess", X => X.setSpan, "call", X => X(W)]);
          let J = Z.call(this, ...G);
          if (WB1.isThenable(J)) {
            return J.then(X => {
              ll([W, "optionalAccess", F => F.end, "call", F => F()]);
              ll([Y, "optionalAccess", F => F.setSpan, "call", F => F(I)]);
              return X;
            });
          }
          ll([W, "optionalAccess", X => X.end, "call", X => X()]);
          ll([Y, "optionalAccess", X => X.setSpan, "call", X => X(I)]);
          return J;
        };
      });
    }
  }
  MV1.__initStatic();
  kl0.GraphQL = MV1;
}