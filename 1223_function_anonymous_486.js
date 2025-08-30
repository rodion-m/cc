UQA => {
  Object.defineProperty(UQA, "__esModule", {
    value: true
  });
  UQA.elementAt = undefined;
  var CQA = In1();
  var jiQ = NR();
  var yiQ = gp();
  var kiQ = fp();
  var _iQ = hp();
  function xiQ(A, B) {
    if (A < 0) {
      throw new CQA.ArgumentOutOfRangeError();
    }
    var Q = arguments.length >= 2;
    return function (Z) {
      return Z.pipe(jiQ.filter(function (G, Y) {
        return Y === A;
      }), _iQ.take(1), Q ? kiQ.defaultIfEmpty(B) : yiQ.throwIfEmpty(function () {
        return new CQA.ArgumentOutOfRangeError();
      }));
    };
  }
  UQA.elementAt = xiQ;
}