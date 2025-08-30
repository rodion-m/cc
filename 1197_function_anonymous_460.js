CBA => {
  Object.defineProperty(CBA, "__esModule", {
    value: true
  });
  CBA.toArray = undefined;
  var glQ = mf();
  var ulQ = IB();
  function mlQ(A, B) {
    A.push(B);
    return A;
  }
  function dlQ() {
    return ulQ.operate(function (A, B) {
      glQ.reduce(mlQ, [])(A).subscribe(B);
    });
  }
  CBA.toArray = dlQ;
}