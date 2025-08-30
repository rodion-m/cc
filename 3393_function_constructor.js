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