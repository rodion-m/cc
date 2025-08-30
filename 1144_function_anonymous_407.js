n0A => {
  Object.defineProperty(n0A, "__esModule", {
    value: true
  });
  n0A.EmptyError = undefined;
  var AmQ = aj();
  n0A.EmptyError = AmQ.createErrorClass(function (A) {
    return function B() {
      A(this);
      this.name = "EmptyError";
      this.message = "no elements in sequence";
    };
  });
}