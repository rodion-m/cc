rKB => {
  Object.defineProperty(rKB, "__esModule", {
    value: true
  });
  rKB.ViewRegistry = undefined;
  class sKB {
    _registeredViews = [];
    addView(A) {
      this._registeredViews.push(A);
    }
    findViews(A, B) {
      return this._registeredViews.filter(Z => {
        return this._matchInstrument(Z.instrumentSelector, A) && this._matchMeter(Z.meterSelector, B);
      });
    }
    _matchInstrument(A, B) {
      return (A.getType() === undefined || B.type === A.getType()) && A.getNameFilter().match(B.name) && A.getUnitFilter().match(B.unit);
    }
    _matchMeter(A, B) {
      return A.getNameFilter().match(B.name) && (B.version === undefined || A.getVersionFilter().match(B.version)) && (B.schemaUrl === undefined || A.getSchemaUrlFilter().match(B.schemaUrl));
    }
  }
  rKB.ViewRegistry = sKB;
}