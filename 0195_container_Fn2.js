class Fn2 {
    constructor(A) {
      ht.add(this);
      OP.set(this, new Map());
      this.capacity = A.capacity;
      this.maxAge = A.maxAge;
    }
    set(A, B) {
      Cw(this, ht, "m", MV0).call(this, A, B);
      Cw(this, ht, "m", OV0).call(this);
    }
    get(A) {
      let B = Cw(this, OP, "f").get(A);
      if (!B) {
        return;
      }
      Cw(this, ht, "m", MV0).call(this, A, B.value);
      Cw(this, ht, "m", OV0).call(this);
      return B.value;
    }
  }