class Tt2 extends wM6 {
    constructor(A, B) {
      super(A, B);
      this.posTracker = NM6.install(A, qM6);
      this.lastErrOffset = -1;
    }
    _reportError(A) {
      if (this.lastErrOffset !== this.posTracker.offset) {
        this.lastErrOffset = this.posTracker.offset;
        super._reportError(A);
      }
    }
  }