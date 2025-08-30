Ca0 => {
  var {
    _optionalChain: za0
  } = EA();
  Object.defineProperty(Ca0, "__esModule", {
    value: true
  });
  var Ap = j9();
  var Da0 = EA();
  function kSQ(A = {}) {
    return function ({
      path: B,
      type: Q,
      next: Z,
      rawInput: G
    }) {
      let Y = za0([Ap.getClient, "call", X => X(), "optionalAccess", X => X.getOptions, "call", X => X()]);
      let I = Ap.getCurrentScope().getTransaction();
      if (I) {
        I.updateName(`trpc/${B}`);
        I.setAttribute(Ap.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, "route");
        I.op = "rpc.server";
        let X = {
          procedure_type: Q
        };
        if (A.attachRpcInput !== undefined ? A.attachRpcInput : za0([Y, "optionalAccess", F => F.sendDefaultPii])) {
          X.input = Da0.normalize(G);
        }
        I.setContext("trpc", X);
      }
      function W(X) {
        if (!X.ok) {
          Ap.captureException(X.error, {
            mechanism: {
              handled: false,
              data: {
                function: "trpcMiddleware"
              }
            }
          });
        }
      }
      let J;
      try {
        J = Z();
      } catch (X) {
        Ap.captureException(X, {
          mechanism: {
            handled: false,
            data: {
              function: "trpcMiddleware"
            }
          }
        });
        throw X;
      }
      if (Da0.isThenable(J)) {
        Promise.resolve(J).then(X => {
          W(X);
        }, X => {
          Ap.captureException(X, {
            mechanism: {
              handled: false,
              data: {
                function: "trpcMiddleware"
              }
            }
          });
        });
      } else {
        W(J);
      }
      return J;
    };
  }
  Ca0.trpcMiddleware = kSQ;
}