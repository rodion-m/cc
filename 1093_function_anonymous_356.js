ue0 => {
  Object.defineProperty(ue0, "__esModule", {
    value: true
  });
  ue0.ObjectUnsubscribedError = undefined;
  var QhQ = aj();
  ue0.ObjectUnsubscribedError = QhQ.createErrorClass(function (A) {
    return function B() {
      A(this);
      this.name = "ObjectUnsubscribedError";
      this.message = "object unsubscribed";
    };
  });
}