L9A => {
  Object.defineProperty(L9A, "__esModule", {
    value: true
  });
  L9A.publishReplay = undefined;
  var TaQ = bK1();
  var PaQ = nB1();
  var N9A = g8();
  function SaQ(A, B, Q, Z) {
    if (Q && !N9A.isFunction(Q)) {
      Z = Q;
    }
    var G = N9A.isFunction(Q) ? Q : undefined;
    return function (Y) {
      return PaQ.multicast(new TaQ.ReplaySubject(A, B, Z), G)(Y);
    };
  }
  L9A.publishReplay = SaQ;
}