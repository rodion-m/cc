f4A => {
  Object.defineProperty(f4A, "__esModule", {
    value: true
  });
  f4A.timestamp = undefined;
  var yrQ = vK1();
  var krQ = qR();
  function _rQ(A = yrQ.dateTimestampProvider) {
    return krQ.map(function (B) {
      return {
        value: B,
        timestamp: A.now()
      };
    });
  }
  f4A.timestamp = _rQ;
}