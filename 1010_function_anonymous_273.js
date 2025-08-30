ii0 => {
  Object.defineProperty(ii0, "__esModule", {
    value: true
  });
  var TRQ = X1("util");
  var gV1 = j9();
  var ci0 = EA();
  var li0 = "Console";
  var PRQ = () => {
    return {
      name: li0,
      setupOnce() {},
      setup(A) {
        ci0.addConsoleInstrumentationHandler(({
          args: B,
          level: Q
        }) => {
          if (gV1.getClient() !== A) {
            return;
          }
          gV1.addBreadcrumb({
            category: "console",
            level: ci0.severityLevelFromString(Q),
            message: TRQ.format.apply(undefined, B)
          }, {
            input: [...B],
            level: Q
          });
        });
      }
    };
  };
  var pi0 = gV1.defineIntegration(PRQ);
  var SRQ = gV1.convertIntegrationFnToClass(li0, pi0);
  ii0.Console = SRQ;
  ii0.consoleIntegration = pi0;
}