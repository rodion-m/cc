B2A => {
  Object.defineProperty(B2A, "__esModule", {
    value: true
  });
  B2A.fromEventPattern = undefined;
  var pdQ = Y7();
  var idQ = g8();
  var ndQ = ej();
  function A2A(A, B, Q) {
    if (Q) {
      return A2A(A, B).pipe(ndQ.mapOneOrManyArgs(Q));
    }
    return new pdQ.Observable(function (Z) {
      function G() {
        var I = [];
        for (var W = 0; W < arguments.length; W++) {
          I[W] = arguments[W];
        }
        return Z.next(I.length === 1 ? I[0] : I);
      }
      var Y = A(G);
      if (idQ.isFunction(B)) {
        return function () {
          return B(G, Y);
        };
      } else {
        return undefined;
      }
    });
  }
  B2A.fromEventPattern = A2A;
}