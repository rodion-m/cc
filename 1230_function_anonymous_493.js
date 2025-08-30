kQA => {
  Object.defineProperty(kQA, "__esModule", {
    value: true
  });
  kQA.finalize = undefined;
  var tiQ = IB();
  function eiQ(A) {
    return tiQ.operate(function (B, Q) {
      try {
        B.subscribe(Q);
      } finally {
        Q.add(A);
      }
    });
  }
  kQA.finalize = eiQ;
}