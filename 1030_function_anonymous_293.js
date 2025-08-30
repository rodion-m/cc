Ka0 => {
  Object.defineProperty(Ka0, "__esModule", {
    value: true
  });
  var PSQ = j9();
  var SSQ = YK1();
  function jSQ(A) {
    let B = PSQ.getClient();
    new SSQ.Anr(A).setup(B);
    return Promise.resolve();
  }
  Ka0.enableAnrDetection = jSQ;
}