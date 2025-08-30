Sg0 => {
  Object.defineProperty(Sg0, "__esModule", {
    value: true
  });
  var MGQ = nd1();
  var Oc1 = Mc1();
  function OGQ(A) {
    let B = [];
    function Q() {
      return A === undefined || B.length < A;
    }
    function Z(I) {
      return B.splice(B.indexOf(I), 1)[0];
    }
    function G(I) {
      if (!Q()) {
        return Oc1.rejectedSyncPromise(new MGQ.SentryError("Not adding Promise because buffer limit was reached."));
      }
      let W = I();
      if (B.indexOf(W) === -1) {
        B.push(W);
      }
      W.then(() => Z(W)).then(null, () => Z(W).then(null, () => {}));
      return W;
    }
    function Y(I) {
      return new Oc1.SyncPromise((W, J) => {
        let X = B.length;
        if (!X) {
          return W(true);
        }
        let F = setTimeout(() => {
          if (I && I > 0) {
            W(false);
          }
        }, I);
        B.forEach(V => {
          Oc1.resolvedSyncPromise(V).then(() => {
            if (! --X) {
              clearTimeout(F);
              W(true);
            }
          }, J);
        });
      });
    }
    return {
      $: B,
      add: G,
      drain: Y
    };
  }
  Sg0.makePromiseBuffer = OGQ;
}