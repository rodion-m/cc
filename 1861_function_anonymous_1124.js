(qw8, e02) => {
  var {
    pipeline: DJ4
  } = X1("node:stream");
  var {
    fetching: CJ4
  } = S61();
  var {
    makeRequest: UJ4
  } = Xs();
  var {
    webidl: VT
  } = gJ();
  var {
    EventSourceStream: EJ4
  } = i02();
  var {
    parseMIMEType: $J4
  } = gK();
  var {
    createFastMessageEvent: wJ4
  } = Ds();
  var {
    isNetworkError: n02
  } = T61();
  var {
    delay: qJ4
  } = h40();
  var {
    kEnumerableProperty: Dg
  } = s4();
  var {
    environmentSettingsObject: a02
  } = $z();
  var s02 = false;
  var r02 = 3000;
  var d61 = 0;
  var o02 = 1;
  var c61 = 2;
  var NJ4 = "anonymous";
  var LJ4 = "use-credentials";
  class ws extends EventTarget {
    #A = {
      open: null,
      error: null,
      message: null
    };
    #B = null;
    #Q = false;
    #Z = d61;
    #G = null;
    #J = null;
    #Y;
    #F;
    constructor(A, B = {}) {
      super();
      VT.util.markAsUncloneable(this);
      let Q = "EventSource constructor";
      VT.argumentLengthCheck(arguments, 1, Q);
      if (!s02) {
        s02 = true;
        process.emitWarning("EventSource is experimental, expect them to change at any time.", {
          code: "UNDICI-ES"
        });
      }
      A = VT.converters.USVString(A, Q, "url");
      B = VT.converters.EventSourceInitDict(B, Q, "eventSourceInitDict");
      this.#Y = B.dispatcher;
      this.#F = {
        lastEventId: "",
        reconnectionTime: r02
      };
      let Z = a02;
      let G;
      try {
        G = new URL(A, Z.settingsObject.baseUrl);
        this.#F.origin = G.origin;
      } catch (W) {
        throw new DOMException(W, "SyntaxError");
      }
      this.#B = G.href;
      let Y = NJ4;
      if (B.withCredentials) {
        Y = LJ4;
        this.#Q = true;
      }
      let I = {
        redirect: "follow",
        keepalive: true,
        mode: "cors",
        credentials: Y === "anonymous" ? "same-origin" : "omit",
        referrer: "no-referrer"
      };
      I.client = a02.settingsObject;
      I.headersList = [["accept", {
        name: "accept",
        value: "text/event-stream"
      }]];
      I.cache = "no-store";
      I.initiator = "other";
      I.urlList = [new URL(this.#B)];
      this.#G = UJ4(I);
      this.#X();
    }
    get readyState() {
      return this.#Z;
    }
    get url() {
      return this.#B;
    }
    get withCredentials() {
      return this.#Q;
    }
    #X() {
      if (this.#Z === c61) {
        return;
      }
      this.#Z = d61;
      let A = {
        request: this.#G,
        dispatcher: this.#Y
      };
      let B = Q => {
        if (n02(Q)) {
          this.dispatchEvent(new Event("error"));
          this.close();
        }
        this.#V();
      };
      A.processResponseEndOfBody = B;
      A.processResponse = Q => {
        if (n02(Q)) {
          if (Q.aborted) {
            this.close();
            this.dispatchEvent(new Event("error"));
            return;
          } else {
            this.#V();
            return;
          }
        }
        let Z = Q.headersList.get("content-type", true);
        let G = Z !== null ? $J4(Z) : "failure";
        let Y = G !== "failure" && G.essence === "text/event-stream";
        if (Q.status !== 200 || Y === false) {
          this.close();
          this.dispatchEvent(new Event("error"));
          return;
        }
        this.#Z = o02;
        this.dispatchEvent(new Event("open"));
        this.#F.origin = Q.urlList[Q.urlList.length - 1].origin;
        let I = new EJ4({
          eventSourceSettings: this.#F,
          push: W => {
            this.dispatchEvent(wJ4(W.type, W.options));
          }
        });
        DJ4(Q.body.stream, I, W => {
          if (W?.aborted === false) {
            this.close();
            this.dispatchEvent(new Event("error"));
          }
        });
      };
      this.#J = CJ4(A);
    }
    async #V() {
      if (this.#Z === c61) {
        return;
      }
      this.#Z = d61;
      this.dispatchEvent(new Event("error"));
      await qJ4(this.#F.reconnectionTime);
      if (this.#Z !== d61) {
        return;
      }
      if (this.#F.lastEventId.length) {
        this.#G.headersList.set("last-event-id", this.#F.lastEventId, true);
      }
      this.#X();
    }
    close() {
      VT.brandCheck(this, ws);
      if (this.#Z === c61) {
        return;
      }
      this.#Z = c61;
      this.#J.abort();
      this.#G = null;
    }
    get onopen() {
      return this.#A.open;
    }
    set onopen(A) {
      if (this.#A.open) {
        this.removeEventListener("open", this.#A.open);
      }
      if (typeof A === "function") {
        this.#A.open = A;
        this.addEventListener("open", A);
      } else {
        this.#A.open = null;
      }
    }
    get onmessage() {
      return this.#A.message;
    }
    set onmessage(A) {
      if (this.#A.message) {
        this.removeEventListener("message", this.#A.message);
      }
      if (typeof A === "function") {
        this.#A.message = A;
        this.addEventListener("message", A);
      } else {
        this.#A.message = null;
      }
    }
    get onerror() {
      return this.#A.error;
    }
    set onerror(A) {
      if (this.#A.error) {
        this.removeEventListener("error", this.#A.error);
      }
      if (typeof A === "function") {
        this.#A.error = A;
        this.addEventListener("error", A);
      } else {
        this.#A.error = null;
      }
    }
  }
  var t02 = {
    CONNECTING: {
      __proto__: null,
      configurable: false,
      enumerable: true,
      value: d61,
      writable: false
    },
    OPEN: {
      __proto__: null,
      configurable: false,
      enumerable: true,
      value: o02,
      writable: false
    },
    CLOSED: {
      __proto__: null,
      configurable: false,
      enumerable: true,
      value: c61,
      writable: false
    }
  };
  Object.defineProperties(ws, t02);
  Object.defineProperties(ws.prototype, t02);
  Object.defineProperties(ws.prototype, {
    close: Dg,
    onerror: Dg,
    onmessage: Dg,
    onopen: Dg,
    readyState: Dg,
    url: Dg,
    withCredentials: Dg
  });
  VT.converters.EventSourceInitDict = VT.dictionaryConverter([{
    key: "withCredentials",
    converter: VT.converters.boolean,
    defaultValue: () => false
  }, {
    key: "dispatcher",
    converter: VT.converters.any
  }]);
  e02.exports = {
    EventSource: ws,
    defaultReconnectionTime: r02
  };
}