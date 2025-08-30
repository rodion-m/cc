_BA => {
  Object.defineProperty(_BA, "__esModule", {
    value: true
  });
  _BA.fromSubscribable = undefined;
  var MpQ = Y7();
  function OpQ(A) {
    return new MpQ.Observable(function (B) {
      return A.subscribe(B);
    });
  }
  _BA.fromSubscribable = OpQ;
}