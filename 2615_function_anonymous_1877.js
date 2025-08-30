TzB => {
  Object.defineProperty(TzB, "__esModule", {
    value: true
  });
  TzB.ExactPredicate = TzB.PatternPredicate = undefined;
  var mA5 = /[\^$\\.+?()[\]{}|]/g;
  class pE0 {
    _matchAll;
    _regexp;
    constructor(A) {
      if (A === "*") {
        this._matchAll = true;
        this._regexp = /.*/;
      } else {
        this._matchAll = false;
        this._regexp = new RegExp(pE0.escapePattern(A));
      }
    }
    match(A) {
      if (this._matchAll) {
        return true;
      }
      return this._regexp.test(A);
    }
    static escapePattern(A) {
      return `^${A.replace(mA5, "\\$&").replace("*", ".*")}$`;
    }
    static hasWildcard(A) {
      return A.includes("*");
    }
  }
  TzB.PatternPredicate = pE0;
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
  TzB.ExactPredicate = RzB;
}