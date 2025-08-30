x2A => {
  Object.defineProperty(x2A, "__esModule", {
    value: true
  });
  x2A.partition = undefined;
  var jcQ = Un1();
  var k2A = NR();
  var _2A = J4();
  function ycQ(A, B, Q) {
    return [k2A.filter(B, Q)(_2A.innerFrom(A)), k2A.filter(jcQ.not(B, Q))(_2A.innerFrom(A))];
  }
  x2A.partition = ycQ;
}