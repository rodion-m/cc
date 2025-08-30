yzB => {
  Object.defineProperty(yzB, "__esModule", {
    value: true
  });
  yzB.InstrumentSelector = undefined;
  var SzB = Cx1();
  class jzB {
    _nameFilter;
    _type;
    _unitFilter;
    constructor(A) {
      this._nameFilter = new SzB.PatternPredicate(A?.name ?? "*");
      this._type = A?.type;
      this._unitFilter = new SzB.ExactPredicate(A?.unit);
    }
    getType() {
      return this._type;
    }
    getNameFilter() {
      return this._nameFilter;
    }
    getUnitFilter() {
      return this._unitFilter;
    }
  }
  yzB.InstrumentSelector = jzB;
}