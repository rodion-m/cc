Qp0 => {
  Object.defineProperty(Qp0, "__esModule", {
    value: true
  });
  var PV1 = eH();
  var zNQ = nl();
  var SV1 = -1;
  var DNQ = () => {
    if (PV1.WINDOW.document && PV1.WINDOW.document.visibilityState) {
      SV1 = PV1.WINDOW.document.visibilityState === "hidden" && !PV1.WINDOW.document.prerendering ? 0 : Infinity;
    }
  };
  var CNQ = () => {
    zNQ.onHidden(({
      timeStamp: A
    }) => {
      SV1 = A;
    }, true);
  };
  var UNQ = () => {
    if (SV1 < 0) {
      DNQ();
      CNQ();
    }
    return {
      get firstHiddenTime() {
        return SV1;
      }
    };
  };
  Qp0.getVisibilityWatcher = UNQ;
}