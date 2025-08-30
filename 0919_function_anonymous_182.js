Nm0 => {
  Object.defineProperty(Nm0, "__esModule", {
    value: true
  });
  var qm0 = EA();
  var BHQ = lq();
  function QHQ(A) {
    return (A || BHQ.getCurrentHub()).getScope().getTransaction();
  }
  var ZHQ = qm0.extractTraceparentData;
  Nm0.stripUrlQueryAndFragment = qm0.stripUrlQueryAndFragment;
  Nm0.extractTraceparentData = ZHQ;
  Nm0.getActiveTransaction = QHQ;
}