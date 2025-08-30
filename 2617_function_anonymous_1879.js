vzB => {
  Object.defineProperty(vzB, "__esModule", {
    value: true
  });
  vzB.MeterSelector = undefined;
  var iE0 = Cx1();
  class xzB {
    _nameFilter;
    _versionFilter;
    _schemaUrlFilter;
    constructor(A) {
      this._nameFilter = new iE0.ExactPredicate(A?.name);
      this._versionFilter = new iE0.ExactPredicate(A?.version);
      this._schemaUrlFilter = new iE0.ExactPredicate(A?.schemaUrl);
    }
    getNameFilter() {
      return this._nameFilter;
    }
    getVersionFilter() {
      return this._versionFilter;
    }
    getSchemaUrlFilter() {
      return this._schemaUrlFilter;
    }
  }
  vzB.MeterSelector = xzB;
}