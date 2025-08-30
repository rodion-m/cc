Gr0 => {
  Object.defineProperty(Gr0, "__esModule", {
    value: true
  });
  var Br0 = j9();
  var Qr0 = XK1();
  var Zr0 = "Automatic instrumentation of CronJob only supports crontab string";
  function TkQ(A, B) {
    let Q = false;
    return new Proxy(A, {
      construct(Z, G) {
        let [Y, I, W, J, X, ...F] = G;
        if (typeof Y !== "string") {
          throw new Error(Zr0);
        }
        if (Q) {
          throw new Error(`A job named '${B}' has already been scheduled`);
        }
        Q = true;
        let V = Qr0.replaceCronNames(Y);
        function K(H, z) {
          return Br0.withMonitor(B, () => {
            return I(H, z);
          }, {
            schedule: {
              type: "crontab",
              value: V
            },
            timezone: X || undefined
          });
        }
        return new Z(Y, K, W, J, X, ...F);
      },
      get(Z, G) {
        if (G === "from") {
          return Y => {
            let {
              cronTime: I,
              onTick: W,
              timeZone: J
            } = Y;
            if (typeof I !== "string") {
              throw new Error(Zr0);
            }
            if (Q) {
              throw new Error(`A job named '${B}' has already been scheduled`);
            }
            Q = true;
            let X = Qr0.replaceCronNames(I);
            Y.onTick = (F, V) => {
              return Br0.withMonitor(B, () => {
                return W(F, V);
              }, {
                schedule: {
                  type: "crontab",
                  value: X
                },
                timezone: J || undefined
              });
            };
            return Z.from(Y);
          };
        } else {
          return Z[G];
        }
      }
    });
  }
  Gr0.instrumentCron = TkQ;
}