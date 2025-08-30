nl0 => {
  Object.defineProperty(nl0, "__esModule", {
    value: true
  });
  var JB1 = eH();
  var nqQ = () => {
    let A = JB1.WINDOW.performance.timing;
    let B = JB1.WINDOW.performance.navigation.type;
    let Q = {
      entryType: "navigation",
      startTime: 0,
      type: B == 2 ? "back_forward" : B === 1 ? "reload" : "navigate"
    };
    for (let Z in A) {
      if (Z !== "navigationStart" && Z !== "toJSON") {
        Q[Z] = Math.max(A[Z] - A.navigationStart, 0);
      }
    }
    return Q;
  };
  var aqQ = () => {
    if (JB1.WINDOW.__WEB_VITALS_POLYFILL__) {
      return JB1.WINDOW.performance && (performance.getEntriesByType && performance.getEntriesByType("navigation")[0] || nqQ());
    } else {
      return JB1.WINDOW.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    }
  };
  nl0.getNavigationEntry = aqQ;
}