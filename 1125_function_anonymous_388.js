o1A => {
  Object.defineProperty(o1A, "__esModule", {
    value: true
  });
  o1A.iterator = o1A.getSymbolIterator = undefined;
  function r1A() {
    if (typeof Symbol !== "function" || !Symbol.iterator) {
      return "@@iterator";
    }
    return Symbol.iterator;
  }
  o1A.getSymbolIterator = r1A;
  o1A.iterator = r1A();
}