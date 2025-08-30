ut0 => {
  Object.defineProperty(ut0, "__esModule", {
    value: true
  });
  ut0.UnsubscriptionError = undefined;
  var QfQ = aj();
  ut0.UnsubscriptionError = QfQ.createErrorClass(function (A) {
    return function B(Q) {
      A(this);
      this.message = Q ? `${Q.length} errors occurred during unsubscription:
${Q.map(function (Z, G) {
        return G + 1 + ") " + Z.toString();
      }).join(`
  `)}` : "";
      this.name = "UnsubscriptionError";
      this.errors = Q;
    };
  });
}