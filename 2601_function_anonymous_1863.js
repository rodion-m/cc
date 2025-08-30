wHB => {
  Object.defineProperty(wHB, "__esModule", {
    value: true
  });
  wHB.AttributeHashMap = wHB.HashMap = undefined;
  var s05 = vw();
  class uE0 {
    _hash;
    _valueMap = new Map();
    _keyMap = new Map();
    constructor(A) {
      this._hash = A;
    }
    get(A, B) {
      B ??= this._hash(A);
      return this._valueMap.get(B);
    }
    getOrDefault(A, B) {
      let Q = this._hash(A);
      if (this._valueMap.has(Q)) {
        return this._valueMap.get(Q);
      }
      let Z = B();
      if (!this._keyMap.has(Q)) {
        this._keyMap.set(Q, A);
      }
      this._valueMap.set(Q, Z);
      return Z;
    }
    set(A, B, Q) {
      Q ??= this._hash(A);
      if (!this._keyMap.has(Q)) {
        this._keyMap.set(Q, A);
      }
      this._valueMap.set(Q, B);
    }
    has(A, B) {
      B ??= this._hash(A);
      return this._valueMap.has(B);
    }
    *keys() {
      let A = this._keyMap.entries();
      let B = A.next();
      while (B.done !== true) {
        yield [B.value[1], B.value[0]];
        B = A.next();
      }
    }
    *entries() {
      let A = this._valueMap.entries();
      let B = A.next();
      while (B.done !== true) {
        yield [this._keyMap.get(B.value[0]), B.value[1], B.value[0]];
        B = A.next();
      }
    }
    get size() {
      return this._valueMap.size;
    }
  }
  wHB.HashMap = uE0;
  class $HB extends uE0 {
    constructor() {
      super(s05.hashAttributes);
    }
  }
  wHB.AttributeHashMap = $HB;
}