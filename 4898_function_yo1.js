function yo1(A, B = 300000) {
  let Q = new Map();
  let Z = (...G) => {
    let Y = JSON.stringify(G);
    let I = Q.get(Y);
    let W = Date.now();
    if (!I) {
      Q.set(Y, {
        value: A(...G),
        timestamp: W,
        refreshing: false
      });
    }
    if (I && W - I.timestamp > B && !I.refreshing) {
      I.refreshing = true;
      Promise.resolve().then(() => {
        let J = A(...G);
        Q.set(Y, {
          value: J,
          timestamp: Date.now(),
          refreshing: false
        });
      }).catch(J => {
        w1(J instanceof Error ? J : new Error(String(J)));
        let X = Q.get(Y);
        if (X) {
          X.refreshing = false;
        }
      });
      return I.value;
    }
    return Q.get(Y).value;
  };
  Z.cache = {
    clear: () => Q.clear()
  };
  return Z;
}