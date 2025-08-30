class rU0 {
    backing;
    indexBase;
    indexStart;
    indexEnd;
    constructor(A = new oU0(), B = 0, Q = 0, Z = 0) {
      this.backing = A;
      this.indexBase = B;
      this.indexStart = Q;
      this.indexEnd = Z;
    }
    get offset() {
      return this.indexStart;
    }
    get length() {
      if (this.backing.length === 0) {
        return 0;
      }
      if (this.indexEnd === this.indexStart && this.at(0) === 0) {
        return 0;
      }
      return this.indexEnd - this.indexStart + 1;
    }
    counts() {
      return Array.from({
        length: this.length
      }, (A, B) => this.at(B));
    }
    at(A) {
      let B = this.indexBase - this.indexStart;
      if (A < B) {
        A += this.backing.length;
      }
      A -= B;
      return this.backing.countAt(A);
    }
    incrementBucket(A, B) {
      this.backing.increment(A, B);
    }
    decrementBucket(A, B) {
      this.backing.decrement(A, B);
    }
    trim() {
      for (let A = 0; A < this.length; A++) {
        if (this.at(A) !== 0) {
          this.indexStart += A;
          break;
        } else if (A === this.length - 1) {
          this.indexStart = this.indexEnd = this.indexBase = 0;
          return;
        }
      }
      for (let A = this.length - 1; A >= 0; A--) {
        if (this.at(A) !== 0) {
          this.indexEnd -= this.length - A - 1;
          break;
        }
      }
      this._rotate();
    }
    downscale(A) {
      this._rotate();
      let B = 1 + this.indexEnd - this.indexStart;
      let Q = 1 << A;
      let Z = 0;
      let G = 0;
      for (let Y = this.indexStart; Y <= this.indexEnd;) {
        let I = Y % Q;
        if (I < 0) {
          I += Q;
        }
        for (let W = I; W < Q && Z < B; W++) {
          this._relocateBucket(G, Z);
          Z++;
          Y++;
        }
        G++;
      }
      this.indexStart >>= A;
      this.indexEnd >>= A;
      this.indexBase = this.indexStart;
    }
    clone() {
      return new rU0(this.backing.clone(), this.indexBase, this.indexStart, this.indexEnd);
    }
    _rotate() {
      let A = this.indexBase - this.indexStart;
      if (A === 0) {
        return;
      } else if (A > 0) {
        this.backing.reverse(0, this.backing.length);
        this.backing.reverse(0, A);
        this.backing.reverse(A, this.backing.length);
      } else {
        this.backing.reverse(0, this.backing.length);
        this.backing.reverse(0, this.backing.length + A);
      }
      this.indexBase = this.indexStart;
    }
    _relocateBucket(A, B) {
      if (A === B) {
        return;
      }
      this.incrementBucket(A, this.backing.emptyBucket(B));
    }
  }