(eE8, baA) => {
  var dQ0 = Symbol.for("undici.globalOrigin.1");
  function E44() {
    return globalThis[dQ0];
  }
  function $44(A) {
    if (A === undefined) {
      Object.defineProperty(globalThis, dQ0, {
        value: undefined,
        writable: true,
        enumerable: false,
        configurable: false
      });
      return;
    }
    let B = new URL(A);
    if (B.protocol !== "http:" && B.protocol !== "https:") {
      throw new TypeError(`Only http & https urls are allowed, received ${B.protocol}`);
    }
    Object.defineProperty(globalThis, dQ0, {
      value: B,
      writable: true,
      enumerable: false,
      configurable: false
    });
  }
  baA.exports = {
    getGlobalOrigin: E44,
    setGlobalOrigin: $44
  };
}