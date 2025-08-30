class uoA extends hoA {
    constructor(A) {
      super({
        autoDestroy: true
      });
      this[Zs] = A;
    }
    _read() {
      this[Zs]();
    }
    _destroy(A, B) {
      if (!A && !this._readableState.endEmitted) {
        A = new d90();
      }
      B(A);
    }
  }