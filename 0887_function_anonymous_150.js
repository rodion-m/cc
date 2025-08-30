ag0 => {
  Object.defineProperty(ag0, "__esModule", {
    value: true
  });
  var lg0 = bX();
  var pg0 = 1000;
  function ig0() {
    return Date.now() / pg0;
  }
  function IYQ() {
    let {
      performance: A
    } = lg0.GLOBAL_OBJ;
    if (!A || !A.now) {
      return ig0;
    }
    let B = Date.now() - A.now();
    let Q = A.timeOrigin == null ? B : A.timeOrigin;
    return () => {
      return (Q + A.now()) / pg0;
    };
  }
  var ng0 = IYQ();
  var WYQ = ng0;
  ag0._browserPerformanceTimeOriginMode = undefined;
  var JYQ = (() => {
    let {
      performance: A
    } = lg0.GLOBAL_OBJ;
    if (!A || !A.now) {
      ag0._browserPerformanceTimeOriginMode = "none";
      return;
    }
    let B = 3600000;
    let Q = A.now();
    let Z = Date.now();
    let G = A.timeOrigin ? Math.abs(A.timeOrigin + Q - Z) : B;
    let Y = G < B;
    let I = A.timing && A.timing.navigationStart;
    let J = typeof I === "number" ? Math.abs(I + Q - Z) : B;
    let X = J < B;
    if (Y || X) {
      if (G <= J) {
        ag0._browserPerformanceTimeOriginMode = "timeOrigin";
        return A.timeOrigin;
      } else {
        ag0._browserPerformanceTimeOriginMode = "navigationStart";
        return I;
      }
    }
    ag0._browserPerformanceTimeOriginMode = "dateNow";
    return Z;
  })();
  ag0.browserPerformanceTimeOrigin = JYQ;
  ag0.dateTimestampInSeconds = ig0;
  ag0.timestampInSeconds = ng0;
  ag0.timestampWithMs = WYQ;
}