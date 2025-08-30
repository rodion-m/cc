iQA => {
  Object.defineProperty(iQA, "__esModule", {
    value: true
  });
  iQA.last = undefined;
  var TnQ = oj();
  var PnQ = NR();
  var SnQ = GH1();
  var jnQ = gp();
  var ynQ = fp();
  var knQ = wJ();
  function _nQ(A, B) {
    var Q = arguments.length >= 2;
    return function (Z) {
      return Z.pipe(A ? PnQ.filter(function (G, Y) {
        return A(G, Y, Z);
      }) : knQ.identity, SnQ.takeLast(1), Q ? ynQ.defaultIfEmpty(B) : jnQ.throwIfEmpty(function () {
        return new TnQ.EmptyError();
      }));
    };
  }
  iQA.last = _nQ;
}