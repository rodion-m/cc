class $b0 {
    constructor() {
      this._data = {};
    }
    get(A, B) {
      let Z = this._data[A];
      let G = Z?.stableID;
      let Y = B?.customIDs?.stableID;
      if (Y && G && Y !== G) {
        eX1.Log.warn("'StatsigUser.customIDs.stableID' mismatch");
        return null;
      }
      return Z;
    }
    add(A, B) {
      let Q = wb0(this._data, Ub0 - 1);
      if (Q) {
        delete this._data[Q];
      }
      this._data[A] = B;
    }
    merge(A) {
      this._data = Object.assign(Object.assign({}, this._data), A);
    }
  }