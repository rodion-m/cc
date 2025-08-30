Ug0 => {
  Object.defineProperty(Ug0, "__esModule", {
    value: true
  });
  function iZQ() {
    let A = typeof WeakSet === "function";
    let B = A ? new WeakSet() : [];
    function Q(G) {
      if (A) {
        if (B.has(G)) {
          return true;
        }
        B.add(G);
        return false;
      }
      for (let Y = 0; Y < B.length; Y++) {
        if (B[Y] === G) {
          return true;
        }
      }
      B.push(G);
      return false;
    }
    function Z(G) {
      if (A) {
        B.delete(G);
      } else {
        for (let Y = 0; Y < B.length; Y++) {
          if (B[Y] === G) {
            B.splice(Y, 1);
            break;
          }
        }
      }
    }
    return [Q, Z];
  }
  Ug0.memoBuilder = iZQ;
}