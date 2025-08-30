(Gw8, S12) => {
  var {
    kConstruct: k61
  } = rw1();
  var {
    Cache: tw1
  } = P12();
  var {
    webidl: oX
  } = gJ();
  var {
    kEnumerableProperty: _61
  } = s4();
  class _k {
    #A = new Map();
    constructor() {
      if (arguments[0] !== k61) {
        oX.illegalConstructor();
      }
      oX.util.markAsUncloneable(this);
    }
    async match(A, B = {}) {
      oX.brandCheck(this, _k);
      oX.argumentLengthCheck(arguments, 1, "CacheStorage.match");
      A = oX.converters.RequestInfo(A);
      B = oX.converters.MultiCacheQueryOptions(B);
      if (B.cacheName != null) {
        if (this.#A.has(B.cacheName)) {
          let Q = this.#A.get(B.cacheName);
          return await new tw1(k61, Q).match(A, B);
        }
      } else {
        for (let Q of this.#A.values()) {
          let G = await new tw1(k61, Q).match(A, B);
          if (G !== undefined) {
            return G;
          }
        }
      }
    }
    async has(A) {
      oX.brandCheck(this, _k);
      let B = "CacheStorage.has";
      oX.argumentLengthCheck(arguments, 1, B);
      A = oX.converters.DOMString(A, B, "cacheName");
      return this.#A.has(A);
    }
    async open(A) {
      oX.brandCheck(this, _k);
      let B = "CacheStorage.open";
      oX.argumentLengthCheck(arguments, 1, B);
      A = oX.converters.DOMString(A, B, "cacheName");
      if (this.#A.has(A)) {
        let Z = this.#A.get(A);
        return new tw1(k61, Z);
      }
      let Q = [];
      this.#A.set(A, Q);
      return new tw1(k61, Q);
    }
    async delete(A) {
      oX.brandCheck(this, _k);
      let B = "CacheStorage.delete";
      oX.argumentLengthCheck(arguments, 1, B);
      A = oX.converters.DOMString(A, B, "cacheName");
      return this.#A.delete(A);
    }
    async keys() {
      oX.brandCheck(this, _k);
      return [...this.#A.keys()];
    }
  }
  Object.defineProperties(_k.prototype, {
    [Symbol.toStringTag]: {
      value: "CacheStorage",
      configurable: true
    },
    match: _61,
    has: _61,
    open: _61,
    delete: _61,
    keys: _61
  });
  S12.exports = {
    CacheStorage: _k
  };
}