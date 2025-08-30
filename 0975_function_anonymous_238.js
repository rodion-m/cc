cl0 => {
  Object.defineProperty(cl0, "__esModule", {
    value: true
  });
  var ul0 = j9();
  var ml0 = EA();
  var dl0 = EK();
  var pl1 = eH();
  function mqQ() {
    if (pl1.WINDOW.document) {
      pl1.WINDOW.document.addEventListener("visibilitychange", () => {
        let A = ul0.getActiveTransaction();
        if (pl1.WINDOW.document.hidden && A) {
          let {
            op: Q,
            status: Z
          } = ul0.spanToJSON(A);
          if (dl0.DEBUG_BUILD) {
            ml0.logger.log(`[Tracing] Transaction: cancelled -> since tab moved to the background, op: ${Q}`);
          }
          if (!Z) {
            A.setStatus("cancelled");
          }
          A.setTag("visibilitychange", "document.hidden");
          A.end();
        }
      });
    } else if (dl0.DEBUG_BUILD) {
      ml0.logger.warn("[Tracing] Could not set up background tab detection due to lack of global document");
    }
  }
  cl0.registerBackgroundTabDetection = mqQ;
}