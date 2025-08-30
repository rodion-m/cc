s0A => {
  Object.defineProperty(s0A, "__esModule", {
    value: true
  });
  s0A.lastValueFrom = undefined;
  var BmQ = oj();
  function QmQ(A, B) {
    var Q = typeof B === "object";
    return new Promise(function (Z, G) {
      var Y = false;
      var I;
      A.subscribe({
        next: function (W) {
          I = W;
          Y = true;
        },
        error: G,
        complete: function () {
          if (Y) {
            Z(I);
          } else if (Q) {
            Z(B.defaultValue);
          } else {
            G(new BmQ.EmptyError());
          }
        }
      });
    });
  }
  s0A.lastValueFrom = QmQ;
}