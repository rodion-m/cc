el0 => {
  Object.defineProperty(el0, "__esModule", {
    value: true
  });
  var tl0 = eH();
  var INQ = (A, B) => {
    let Q = Z => {
      if (Z.type === "pagehide" || tl0.WINDOW.document.visibilityState === "hidden") {
        A(Z);
        if (B) {
          removeEventListener("visibilitychange", Q, true);
          removeEventListener("pagehide", Q, true);
        }
      }
    };
    if (tl0.WINDOW.document) {
      addEventListener("visibilitychange", Q, true);
      addEventListener("pagehide", Q, true);
    }
  };
  el0.onHidden = INQ;
}