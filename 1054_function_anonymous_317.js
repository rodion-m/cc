Xr0 => {
  Object.defineProperty(Xr0, "__esModule", {
    value: true
  });
  var _kQ = j9();
  var xkQ = XK1();
  function vkQ(A) {
    return new Proxy(A, {
      get(B, Q) {
        if (Q === "scheduleJob") {
          return new Proxy(B.scheduleJob, {
            apply(Z, G, Y) {
              let [I, W] = Y;
              if (typeof I !== "string" || typeof W !== "string") {
                throw new Error("Automatic instrumentation of 'node-schedule' requires the first parameter of 'scheduleJob' to be a job name string and the second parameter to be a crontab string");
              }
              let J = I;
              let X = W;
              return _kQ.withMonitor(J, () => {
                return Z.apply(G, Y);
              }, {
                schedule: {
                  type: "crontab",
                  value: xkQ.replaceCronNames(X)
                }
              });
            }
          });
        }
        return B[Q];
      }
    });
  }
  Xr0.instrumentNodeSchedule = vkQ;
}