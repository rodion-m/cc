gQA => {
  Object.defineProperty(gQA, "__esModule", {
    value: true
  });
  gQA.first = undefined;
  var WnQ = oj();
  var JnQ = NR();
  var XnQ = hp();
  var FnQ = fp();
  var VnQ = gp();
  var KnQ = wJ();
  function HnQ(A, B) {
    var Q = arguments.length >= 2;
    return function (Z) {
      return Z.pipe(A ? JnQ.filter(function (G, Y) {
        return A(G, Y, Z);
      }) : KnQ.identity, XnQ.take(1), Q ? FnQ.defaultIfEmpty(B) : VnQ.throwIfEmpty(function () {
        return new WnQ.EmptyError();
      }));
    };
  }
  gQA.first = HnQ;
}