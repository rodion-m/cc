Wr0 => {
  var {
    _optionalChain: Ir0
  } = EA();
  Object.defineProperty(Wr0, "__esModule", {
    value: true
  });
  var SkQ = j9();
  var jkQ = XK1();
  function ykQ(A) {
    return new Proxy(A, {
      get(B, Q) {
        if (Q === "schedule" && B.schedule) {
          return new Proxy(B.schedule, {
            apply(Z, G, Y) {
              let [I,, W] = Y;
              if (!Ir0([W, "optionalAccess", J => J.name])) {
                throw new Error("Missing \"name\" for scheduled job. A name is required for Sentry check-in monitoring.");
              }
              return SkQ.withMonitor(W.name, () => {
                return Z.apply(G, Y);
              }, {
                schedule: {
                  type: "crontab",
                  value: jkQ.replaceCronNames(I)
                },
                timezone: Ir0([W, "optionalAccess", J => J.timezone])
              });
            }
          });
        } else {
          return B[Q];
        }
      }
    });
  }
  Wr0.instrumentNodeCron = ykQ;
}