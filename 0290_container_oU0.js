class oU0 {
    _counts;
    constructor(A = [0]) {
      this._counts = A;
    }
    get length() {
      return this._counts.length;
    }
    countAt(A) {
      return this._counts[A];
    }
    growTo(A, B, Q) {
      let Z = new Array(A).fill(0);
      Z.splice(Q, this._counts.length - B, ...this._counts.slice(B));
      Z.splice(0, B, ...this._counts.slice(0, B));
      this._counts = Z;
    }
    reverse(A, B) {
      let Q = Math.floor((A + B) / 2) - A;
      for (let Z = 0; Z < Q; Z++) {
        let G = this._counts[A + Z];
        this._counts[A + Z] = this._counts[B - Z - 1];
        this._counts[B - Z - 1] = G;
      }
    }
    emptyBucket(A) {
      let B = this._counts[A];
      this._counts[A] = 0;
      return B;
    }
    increment(A, B) {
      this._counts[A] += B;
    }
    decrement(A, B) {
      if (this._counts[A] >= B) {
        this._counts[A] -= B;
      } else {
        this._counts[A] = 0;
      }
    }
    clone() {
      return new oU0([...this._counts]);
    }
  }