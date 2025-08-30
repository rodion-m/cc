class w$ {
  constructor(A, B, Q, Z) {
    this._cachedPath = [];
    this.parent = A;
    this.data = B;
    this._path = Q;
    this._key = Z;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (Array.isArray(this._key)) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
}