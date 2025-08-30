class RzB {
    _matchAll;
    _pattern;
    constructor(A) {
      this._matchAll = A === undefined;
      this._pattern = A;
    }
    match(A) {
      if (this._matchAll) {
        return true;
      }
      if (A === this._pattern) {
        return true;
      }
      return false;
    }
  }