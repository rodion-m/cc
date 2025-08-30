(Xw8, l12) => {
  var {
    webidl: RQ
  } = gJ();
  var {
    kEnumerableProperty: cK
  } = s4();
  var {
    kConstruct: c12
  } = VZ();
  var {
    MessagePort: gI4
  } = X1("node:worker_threads");
  class Rz extends Event {
    #A;
    constructor(A, B = {}) {
      if (A === c12) {
        super(arguments[1], arguments[2]);
        RQ.util.markAsUncloneable(this);
        return;
      }
      let Q = "MessageEvent constructor";
      RQ.argumentLengthCheck(arguments, 1, Q);
      A = RQ.converters.DOMString(A, Q, "type");
      B = RQ.converters.MessageEventInit(B, Q, "eventInitDict");
      super(A, B);
      this.#A = B;
      RQ.util.markAsUncloneable(this);
    }
    get data() {
      RQ.brandCheck(this, Rz);
      return this.#A.data;
    }
    get origin() {
      RQ.brandCheck(this, Rz);
      return this.#A.origin;
    }
    get lastEventId() {
      RQ.brandCheck(this, Rz);
      return this.#A.lastEventId;
    }
    get source() {
      RQ.brandCheck(this, Rz);
      return this.#A.source;
    }
    get ports() {
      RQ.brandCheck(this, Rz);
      if (!Object.isFrozen(this.#A.ports)) {
        Object.freeze(this.#A.ports);
      }
      return this.#A.ports;
    }
    initMessageEvent(A, B = false, Q = false, Z = null, G = "", Y = "", I = null, W = []) {
      RQ.brandCheck(this, Rz);
      RQ.argumentLengthCheck(arguments, 1, "MessageEvent.initMessageEvent");
      return new Rz(A, {
        bubbles: B,
        cancelable: Q,
        data: Z,
        origin: G,
        lastEventId: Y,
        source: I,
        ports: W
      });
    }
    static createFastMessageEvent(A, B) {
      let Q = new Rz(c12, A, B);
      Q.#A = B;
      Q.#A.data ??= null;
      Q.#A.origin ??= "";
      Q.#A.lastEventId ??= "";
      Q.#A.source ??= null;
      Q.#A.ports ??= [];
      return Q;
    }
  }
  var {
    createFastMessageEvent: uI4
  } = Rz;
  delete Rz.createFastMessageEvent;
  class zs extends Event {
    #A;
    constructor(A, B = {}) {
      RQ.argumentLengthCheck(arguments, 1, "CloseEvent constructor");
      A = RQ.converters.DOMString(A, "CloseEvent constructor", "type");
      B = RQ.converters.CloseEventInit(B);
      super(A, B);
      this.#A = B;
      RQ.util.markAsUncloneable(this);
    }
    get wasClean() {
      RQ.brandCheck(this, zs);
      return this.#A.wasClean;
    }
    get code() {
      RQ.brandCheck(this, zs);
      return this.#A.code;
    }
    get reason() {
      RQ.brandCheck(this, zs);
      return this.#A.reason;
    }
  }
  class xk extends Event {
    #A;
    constructor(A, B) {
      RQ.argumentLengthCheck(arguments, 1, "ErrorEvent constructor");
      super(A, B);
      RQ.util.markAsUncloneable(this);
      A = RQ.converters.DOMString(A, "ErrorEvent constructor", "type");
      B = RQ.converters.ErrorEventInit(B ?? {});
      this.#A = B;
    }
    get message() {
      RQ.brandCheck(this, xk);
      return this.#A.message;
    }
    get filename() {
      RQ.brandCheck(this, xk);
      return this.#A.filename;
    }
    get lineno() {
      RQ.brandCheck(this, xk);
      return this.#A.lineno;
    }
    get colno() {
      RQ.brandCheck(this, xk);
      return this.#A.colno;
    }
    get error() {
      RQ.brandCheck(this, xk);
      return this.#A.error;
    }
  }
  Object.defineProperties(Rz.prototype, {
    [Symbol.toStringTag]: {
      value: "MessageEvent",
      configurable: true
    },
    data: cK,
    origin: cK,
    lastEventId: cK,
    source: cK,
    ports: cK,
    initMessageEvent: cK
  });
  Object.defineProperties(zs.prototype, {
    [Symbol.toStringTag]: {
      value: "CloseEvent",
      configurable: true
    },
    reason: cK,
    code: cK,
    wasClean: cK
  });
  Object.defineProperties(xk.prototype, {
    [Symbol.toStringTag]: {
      value: "ErrorEvent",
      configurable: true
    },
    message: cK,
    filename: cK,
    lineno: cK,
    colno: cK,
    error: cK
  });
  RQ.converters.MessagePort = RQ.interfaceConverter(gI4);
  RQ.converters["sequence<MessagePort>"] = RQ.sequenceConverter(RQ.converters.MessagePort);
  var y40 = [{
    key: "bubbles",
    converter: RQ.converters.boolean,
    defaultValue: () => false
  }, {
    key: "cancelable",
    converter: RQ.converters.boolean,
    defaultValue: () => false
  }, {
    key: "composed",
    converter: RQ.converters.boolean,
    defaultValue: () => false
  }];
  RQ.converters.MessageEventInit = RQ.dictionaryConverter([...y40, {
    key: "data",
    converter: RQ.converters.any,
    defaultValue: () => null
  }, {
    key: "origin",
    converter: RQ.converters.USVString,
    defaultValue: () => ""
  }, {
    key: "lastEventId",
    converter: RQ.converters.DOMString,
    defaultValue: () => ""
  }, {
    key: "source",
    converter: RQ.nullableConverter(RQ.converters.MessagePort),
    defaultValue: () => null
  }, {
    key: "ports",
    converter: RQ.converters["sequence<MessagePort>"],
    defaultValue: () => new Array(0)
  }]);
  RQ.converters.CloseEventInit = RQ.dictionaryConverter([...y40, {
    key: "wasClean",
    converter: RQ.converters.boolean,
    defaultValue: () => false
  }, {
    key: "code",
    converter: RQ.converters["unsigned short"],
    defaultValue: () => 0
  }, {
    key: "reason",
    converter: RQ.converters.USVString,
    defaultValue: () => ""
  }]);
  RQ.converters.ErrorEventInit = RQ.dictionaryConverter([...y40, {
    key: "message",
    converter: RQ.converters.DOMString,
    defaultValue: () => ""
  }, {
    key: "filename",
    converter: RQ.converters.USVString,
    defaultValue: () => ""
  }, {
    key: "lineno",
    converter: RQ.converters["unsigned long"],
    defaultValue: () => 0
  }, {
    key: "colno",
    converter: RQ.converters["unsigned long"],
    defaultValue: () => 0
  }, {
    key: "error",
    converter: RQ.converters.any
  }]);
  l12.exports = {
    MessageEvent: Rz,
    CloseEvent: zs,
    ErrorEvent: xk,
    createFastMessageEvent: uI4
  };
}