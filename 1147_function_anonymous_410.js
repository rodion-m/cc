BAA => {
  Object.defineProperty(BAA, "__esModule", {
    value: true
  });
  BAA.ArgumentOutOfRangeError = undefined;
  var ImQ = aj();
  BAA.ArgumentOutOfRangeError = ImQ.createErrorClass(function (A) {
    return function B() {
      A(this);
      this.name = "ArgumentOutOfRangeError";
      this.message = "argument out of range";
    };
  });
}