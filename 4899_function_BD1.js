function BD1(A, B = 300000) {
  let Q = new Map();
  let Z = async (...G) => {
    let Y = JSON.stringify(G);
    let I = Q.get(Y);
    let W = Date.now();
    if (!I) {
      let J = await A(...G);
      Q.set(Y, {
        value: J,
        timestamp: W,
        refreshing: false
      });
      return J;
    }
    if (I && W - I.timestamp > B && !I.refreshing) {
      I.refreshing = true;
      A(...G).then(J => {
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