vQA => {
  Object.defineProperty(vQA, "__esModule", {
    value: true
  });
  vQA.createFind = vQA.find = undefined;
  var AnQ = IB();
  var BnQ = WQ();
  function QnQ(A, B) {
    return AnQ.operate(xQA(A, B, "value"));
  }
  vQA.find = QnQ;
  function xQA(A, B, Q) {
    var Z = Q === "index";
    return function (G, Y) {
      var I = 0;
      G.subscribe(BnQ.createOperatorSubscriber(Y, function (W) {
        var J = I++;
        if (A.call(B, W, J, G)) {
          Y.next(Z ? J : W);
          Y.complete();
        }
      }, function () {
        Y.next(Z ? -1 : undefined);
        Y.complete();
      }));
    };
  }
  vQA.createFind = xQA;
}