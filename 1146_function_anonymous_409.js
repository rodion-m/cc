t0A => {
  Object.defineProperty(t0A, "__esModule", {
    value: true
  });
  t0A.firstValueFrom = undefined;
  var ZmQ = oj();
  var GmQ = Vp();
  function YmQ(A, B) {
    var Q = typeof B === "object";
    return new Promise(function (Z, G) {
      var Y = new GmQ.SafeSubscriber({
        next: function (I) {
          Z(I);
          Y.unsubscribe();
        },
        error: G,
        complete: function () {
          if (Q) {
            Z(B.defaultValue);
          } else {
            G(new ZmQ.EmptyError());
          }
        }
      });
      A.subscribe(Y);
    });
  }
  t0A.firstValueFrom = YmQ;
}