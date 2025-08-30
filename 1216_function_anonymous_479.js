BQA => {
  Object.defineProperty(BQA, "__esModule", {
    value: true
  });
  BQA.delayWhen = undefined;
  var BiQ = lB1();
  var eBA = hp();
  var QiQ = oK1();
  var ZiQ = tK1();
  var GiQ = JN();
  var YiQ = J4();
  function AQA(A, B) {
    if (B) {
      return function (Q) {
        return BiQ.concat(B.pipe(eBA.take(1), QiQ.ignoreElements()), Q.pipe(AQA(A)));
      };
    }
    return GiQ.mergeMap(function (Q, Z) {
      return YiQ.innerFrom(A(Q, Z)).pipe(eBA.take(1), ZiQ.mapTo(Q));
    });
  }
  BQA.delayWhen = AQA;
}