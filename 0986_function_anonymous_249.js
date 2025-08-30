Ip0 => {
  Object.defineProperty(Ip0, "__esModule", {
    value: true
  });
  var RNQ = Lf();
  var Yp0 = 0;
  var nl1 = Infinity;
  var yV1 = 0;
  var TNQ = A => {
    A.forEach(B => {
      if (B.interactionId) {
        nl1 = Math.min(nl1, B.interactionId);
        yV1 = Math.max(yV1, B.interactionId);
        Yp0 = yV1 ? (yV1 - nl1) / 7 + 1 : 0;
      }
    });
  };
  var al1;
  var PNQ = () => {
    if (al1) {
      return Yp0;
    } else {
      return performance.interactionCount || 0;
    }
  };
  var SNQ = () => {
    if ("interactionCount" in performance || al1) {
      return;
    }
    al1 = RNQ.observe("event", TNQ, {
      type: "event",
      buffered: true,
      durationThreshold: 0
    });
  };
  Ip0.getInteractionCount = PNQ;
  Ip0.initInteractionCountPolyfill = SNQ;
}