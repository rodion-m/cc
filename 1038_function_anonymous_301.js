ma0 => {
  Object.defineProperty(ma0, "__esModule", {
    value: true
  });
  var ha0 = j9();
  var pjQ = EA();
  var ga0 = "Debug";
  var ijQ = (A = {}) => {
    let B = {
      debugger: false,
      stringify: false,
      ...A
    };
    return {
      name: ga0,
      setupOnce() {},
      setup(Q) {
        if (!Q.on) {
          return;
        }
        Q.on("beforeSendEvent", (Z, G) => {
          if (B.debugger) {
            debugger;
          }
          pjQ.consoleSandbox(() => {
            if (B.stringify) {
              console.log(JSON.stringify(Z, null, 2));
              if (G && Object.keys(G).length) {
                console.log(JSON.stringify(G, null, 2));
              }
            } else {
              console.log(Z);
              if (G && Object.keys(G).length) {
                console.log(G);
              }
            }
          });
        });
      }
    };
  };
  var ua0 = ha0.defineIntegration(ijQ);
  var njQ = ha0.convertIntegrationFnToClass(ga0, ua0);
  ma0.Debug = njQ;
  ma0.debugIntegration = ua0;
}