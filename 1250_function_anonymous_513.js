C9A => {
  Object.defineProperty(C9A, "__esModule", {
    value: true
  });
  C9A.publish = undefined;
  var UaQ = qJ();
  var EaQ = nB1();
  var $aQ = iB1();
  function waQ(A) {
    if (A) {
      return function (B) {
        return $aQ.connect(A)(B);
      };
    } else {
      return function (B) {
        return EaQ.multicast(new UaQ.Subject())(B);
      };
    }
  }
  C9A.publish = waQ;
}