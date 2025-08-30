class goA extends hoA {
    constructor() {
      super({
        autoDestroy: true
      });
      this[Zs] = null;
    }
    _read() {
      let {
        [Zs]: A
      } = this;
      if (A) {
        this[Zs] = null;
        A();
      }
    }
    _destroy(A, B) {
      this._read();
      B(A);
    }
  }