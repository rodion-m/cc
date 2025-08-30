class Ko0 {
  emitted = {
    afterExit: false,
    exit: false
  };
  listeners = {
    afterExit: [],
    exit: []
  };
  count = 0;
  id = Math.random();
  constructor() {
    if (sp1[ap1]) {
      return sp1[ap1];
    }
    BbQ(sp1, ap1, {
      value: this,
      writable: false,
      enumerable: false,
      configurable: false
    });
  }
  on(A, B) {
    this.listeners[A].push(B);
  }
  removeListener(A, B) {
    let Q = this.listeners[A];
    let Z = Q.indexOf(B);
    if (Z === -1) {
      return;
    }
    if (Z === 0 && Q.length === 1) {
      Q.length = 0;
    } else {
      Q.splice(Z, 1);
    }
  }
  emit(A, B, Q) {
    if (this.emitted[A]) {
      return false;
    }
    this.emitted[A] = true;
    let Z = false;
    for (let G of this.listeners[A]) {
      Z = G(B, Q) === true || Z;
    }
    if (A === "exit") {
      Z = this.emit("afterExit", B, Q) || Z;
    }
    return Z;
  }
}