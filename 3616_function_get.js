get() {
    let A = KH1(this, this[ip], true);
    Object.defineProperty(this, "visible", {
      value: A
    });
    return A;
  }