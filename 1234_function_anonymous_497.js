dQA => {
  Object.defineProperty(dQA, "__esModule", {
    value: true
  });
  dQA.groupBy = undefined;
  var znQ = Y7();
  var DnQ = J4();
  var CnQ = qJ();
  var UnQ = IB();
  var mQA = WQ();
  function EnQ(A, B, Q, Z) {
    return UnQ.operate(function (G, Y) {
      var I;
      if (!B || typeof B === "function") {
        I = B;
      } else {
        Q = B.duration;
        I = B.element;
        Z = B.connector;
      }
      var W = new Map();
      function J(z) {
        W.forEach(z);
        z(Y);
      }
      function X(z) {
        return J(function (D) {
          return D.error(z);
        });
      }
      var F = 0;
      var V = false;
      var K = new mQA.OperatorSubscriber(Y, function (z) {
        try {
          var D = A(z);
          var C = W.get(D);
          if (!C) {
            W.set(D, C = Z ? Z() : new CnQ.Subject());
            var w = H(D, C);
            Y.next(w);
            if (Q) {
              var L = mQA.createOperatorSubscriber(C, function () {
                C.complete();
                if (L !== null && L !== undefined) {
                  L.unsubscribe();
                }
              }, undefined, undefined, function () {
                return W.delete(D);
              });
              K.add(DnQ.innerFrom(Q(w)).subscribe(L));
            }
          }
          C.next(I ? I(z) : z);
        } catch (N) {
          X(N);
        }
      }, function () {
        return J(function (z) {
          return z.complete();
        });
      }, X, function () {
        return W.clear();
      }, function () {
        V = true;
        return F === 0;
      });
      G.subscribe(K);
      function H(z, D) {
        var C = new znQ.Observable(function (w) {
          F++;
          var L = D.subscribe(w);
          return function () {
            L.unsubscribe();
            if (--F === 0 && V) {
              K.unsubscribe();
            }
          };
        });
        C.key = z;
        return C;
      }
    });
  }
  dQA.groupBy = EnQ;
}