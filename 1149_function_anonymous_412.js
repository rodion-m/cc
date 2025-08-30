YAA => {
  Object.defineProperty(YAA, "__esModule", {
    value: true
  });
  YAA.SequenceError = undefined;
  var JmQ = aj();
  YAA.SequenceError = JmQ.createErrorClass(function (A) {
    return function B(Q) {
      A(this);
      this.name = "SequenceError";
      this.message = Q;
    };
  });
}