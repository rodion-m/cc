K4B => {
  Object.defineProperty(K4B, "__esModule", {
    value: true
  });
  K4B.baggageEntryMetadataFromString = K4B.createBaggage = undefined;
  var uf6 = wm();
  var mf6 = J4B();
  var df6 = V4B();
  var cf6 = uf6.DiagAPI.instance();
  function lf6(A = {}) {
    return new mf6.BaggageImpl(new Map(Object.entries(A)));
  }
  K4B.createBaggage = lf6;
  function pf6(A) {
    if (typeof A !== "string") {
      cf6.error(`Cannot create baggage metadata from unknown type: ${typeof A}`);
      A = "";
    }
    return {
      __TYPE__: df6.baggageEntryMetadataSymbol,
      toString() {
        return A;
      }
    };
  }
  K4B.baggageEntryMetadataFromString = pf6;
}