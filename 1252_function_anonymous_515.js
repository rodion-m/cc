w9A => {
  Object.defineProperty(w9A, "__esModule", {
    value: true
  });
  w9A.publishLast = undefined;
  var MaQ = fK1();
  var OaQ = uB1();
  function RaQ() {
    return function (A) {
      var B = new MaQ.AsyncSubject();
      return new OaQ.ConnectableObservable(A, function () {
        return B;
      });
    };
  }
  w9A.publishLast = RaQ;
}