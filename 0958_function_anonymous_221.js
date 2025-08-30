jc0 => {
  Object.defineProperty(jc0, "__esModule", {
    value: true
  });
  var Rc0 = EA();
  var Tc0 = JR();
  var rUQ = "cause";
  var oUQ = 5;
  var Pc0 = "LinkedErrors";
  var tUQ = (A = {}) => {
    let B = A.limit || oUQ;
    let Q = A.key || rUQ;
    return {
      name: Pc0,
      setupOnce() {},
      preprocessEvent(Z, G, Y) {
        let I = Y.getOptions();
        Rc0.applyAggregateErrorsToEvent(Rc0.exceptionFromError, I.stackParser, I.maxValueLength, Q, B, Z, G);
      }
    };
  };
  var Sc0 = Tc0.defineIntegration(tUQ);
  var eUQ = Tc0.convertIntegrationFnToClass(Pc0, Sc0);
  jc0.LinkedErrors = eUQ;
  jc0.linkedErrorsIntegration = Sc0;
}