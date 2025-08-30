$4A => {
  Object.defineProperty($4A, "__esModule", {
    value: true
  });
  $4A.switchScan = undefined;
  var esQ = mp();
  var ArQ = IB();
  function BrQ(A, B) {
    return ArQ.operate(function (Q, Z) {
      var G = B;
      esQ.switchMap(function (Y, I) {
        return A(G, Y, I);
      }, function (Y, I) {
        G = I;
        return I;
      })(Q).subscribe(Z);
      return function () {
        G = null;
      };
    });
  }
  $4A.switchScan = BrQ;
}