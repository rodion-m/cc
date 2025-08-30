(g$8, itA) => {
  var ctA = Symbol.for("undici.globalDispatcher.1");
  var {
    InvalidArgumentError: oZ4
  } = E8();
  var tZ4 = ta();
  if (ptA() === undefined) {
    ltA(new tZ4());
  }
  function ltA(A) {
    if (!A || typeof A.dispatch !== "function") {
      throw new oZ4("Argument agent must implement Agent");
    }
    Object.defineProperty(globalThis, ctA, {
      value: A,
      writable: true,
      enumerable: false,
      configurable: false
    });
  }
  function ptA() {
    return globalThis[ctA];
  }
  itA.exports = {
    setGlobalDispatcher: ltA,
    getGlobalDispatcher: ptA
  };
}