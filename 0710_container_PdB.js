class PdB {
  constructor(A) {
    this._keys = [];
    this._keyMap = {};
    let B = 0;
    A.forEach(Q => {
      let Z = SdB(Q);
      this._keys.push(Z);
      this._keyMap[Z.id] = Z;
      B += Z.weight;
    });
    this._keys.forEach(Q => {
      Q.weight /= B;
    });
  }
  get(A) {
    return this._keyMap[A];
  }
  keys() {
    return this._keys;
  }
  toJSON() {
    return JSON.stringify(this._keys);
  }
}