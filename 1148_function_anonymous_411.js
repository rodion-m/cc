ZAA => {
  Object.defineProperty(ZAA, "__esModule", {
    value: true
  });
  ZAA.NotFoundError = undefined;
  var WmQ = aj();
  ZAA.NotFoundError = WmQ.createErrorClass(function (A) {
    return function B(Q) {
      A(this);
      this.name = "NotFoundError";
      this.message = Q;
    };
  });
}