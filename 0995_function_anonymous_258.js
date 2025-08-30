lp0 => {
  Object.defineProperty(lp0, "__esModule", {
    value: true
  });
  var HB1 = EA();
  var cp0 = EK();
  var zB1 = eH();
  function $MQ(A, B = true, Q = true) {
    if (!zB1.WINDOW || !zB1.WINDOW.location) {
      if (cp0.DEBUG_BUILD) {
        HB1.logger.warn("Could not initialize routing instrumentation due to invalid location");
      }
      return;
    }
    let Z = zB1.WINDOW.location.href;
    let G;
    if (B) {
      G = A({
        name: zB1.WINDOW.location.pathname,
        startTimestamp: HB1.browserPerformanceTimeOrigin ? HB1.browserPerformanceTimeOrigin / 1000 : undefined,
        op: "pageload",
        origin: "auto.pageload.browser",
        metadata: {
          source: "url"
        }
      });
    }
    if (Q) {
      HB1.addHistoryInstrumentationHandler(({
        to: Y,
        from: I
      }) => {
        if (I === undefined && Z && Z.indexOf(Y) !== -1) {
          Z = undefined;
          return;
        }
        if (I !== Y) {
          Z = undefined;
          if (G) {
            if (cp0.DEBUG_BUILD) {
              HB1.logger.log(`[Tracing] Finishing current transaction with op: ${G.op}`);
            }
            G.end();
          }
          G = A({
            name: zB1.WINDOW.location.pathname,
            op: "navigation",
            origin: "auto.navigation.browser",
            metadata: {
              source: "url"
            }
          });
        }
      });
    }
  }
  lp0.instrumentRoutingWithDefaults = $MQ;
}