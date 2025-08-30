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