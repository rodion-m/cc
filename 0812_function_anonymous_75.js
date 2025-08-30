rv0 => {
  Object.defineProperty(rv0, "__esModule", {
    value: true
  });
  rv0._notifyVisibilityChanged = rv0._subscribeToVisiblityChanged = rv0._isUnloading = rv0._isCurrentlyVisible = undefined;
  var iX1 = Jf();
  var nX1 = "foreground";
  var Ud1 = "background";
  var sv0 = [];
  var Cd1 = nX1;
  var Ed1 = false;
  var $4Q = () => {
    return Cd1 === nX1;
  };
  rv0._isCurrentlyVisible = $4Q;
  var w4Q = () => Ed1;
  rv0._isUnloading = w4Q;
  var q4Q = A => {
    sv0.unshift(A);
  };
  rv0._subscribeToVisiblityChanged = q4Q;
  var N4Q = A => {
    if (A === Cd1) {
      return;
    }
    Cd1 = A;
    sv0.forEach(B => B(A));
  };
  rv0._notifyVisibilityChanged = N4Q;
  iX1._addWindowEventListenerSafe("focus", () => {
    Ed1 = false;
    rv0._notifyVisibilityChanged(nX1);
  });
  iX1._addWindowEventListenerSafe("blur", () => rv0._notifyVisibilityChanged(Ud1));
  iX1._addWindowEventListenerSafe("beforeunload", () => {
    Ed1 = true;
    rv0._notifyVisibilityChanged(Ud1);
  });
  iX1._addDocumentEventListenerSafe("visibilitychange", () => {
    rv0._notifyVisibilityChanged(document.visibilityState === "visible" ? nX1 : Ud1);
  });
}