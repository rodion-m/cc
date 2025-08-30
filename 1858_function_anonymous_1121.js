(Ew8, g02) => {
  var {
    webidl: y9
  } = gJ();
  var {
    URLSerializer: aW4
  } = gK();
  var {
    environmentSettingsObject: k02
  } = $z();
  var {
    staticPropertyDescriptors: fk,
    states: m61,
    sentCloseFrameState: sW4,
    sendHints: Jq1
  } = zg();
  var {
    kWebSocketURL: _02,
    kReadyState: f40,
    kController: rW4,
    kBinaryType: Xq1,
    kResponse: x02,
    kSentClose: oW4,
    kByteParser: tW4
  } = x61();
  var {
    isConnecting: eW4,
    isEstablished: AJ4,
    isClosing: BJ4,
    isValidSubprotocol: QJ4,
    fireEvent: v02
  } = f61();
  var {
    establishWebSocketConnection: ZJ4,
    closeWebSocketConnection: b02
  } = v40();
  var {
    ByteParser: GJ4
  } = O02();
  var {
    kEnumerableProperty: cC,
    isBlobLike: f02
  } = s4();
  var {
    getGlobalDispatcher: YJ4
  } = Sw1();
  var {
    types: h02
  } = X1("node:util");
  var {
    ErrorEvent: IJ4,
    CloseEvent: WJ4
  } = Ds();
  var {
    SendQueue: JJ4
  } = y02();
  class k8 extends EventTarget {
    #A = {
      open: null,
      error: null,
      close: null,
      message: null
    };
    #B = 0;
    #Q = "";
    #Z = "";
    #G;
    constructor(A, B = []) {
      super();
      y9.util.markAsUncloneable(this);
      let Q = "WebSocket constructor";
      y9.argumentLengthCheck(arguments, 1, Q);
      let Z = y9.converters["DOMString or sequence<DOMString> or WebSocketInit"](B, Q, "options");
      A = y9.converters.USVString(A, Q, "url");
      B = Z.protocols;
      let G = k02.settingsObject.baseUrl;
      let Y;
      try {
        Y = new URL(A, G);
      } catch (W) {
        throw new DOMException(W, "SyntaxError");
      }
      if (Y.protocol === "http:") {
        Y.protocol = "ws:";
      } else if (Y.protocol === "https:") {
        Y.protocol = "wss:";
      }
      if (Y.protocol !== "ws:" && Y.protocol !== "wss:") {
        throw new DOMException(`Expected a ws: or wss: protocol, got ${Y.protocol}`, "SyntaxError");
      }
      if (Y.hash || Y.href.endsWith("#")) {
        throw new DOMException("Got fragment", "SyntaxError");
      }
      if (typeof B === "string") {
        B = [B];
      }
      if (B.length !== new Set(B.map(W => W.toLowerCase())).size) {
        throw new DOMException("Invalid Sec-WebSocket-Protocol value", "SyntaxError");
      }
      if (B.length > 0 && !B.every(W => QJ4(W))) {
        throw new DOMException("Invalid Sec-WebSocket-Protocol value", "SyntaxError");
      }
      this[_02] = new URL(Y.href);
      let I = k02.settingsObject;
      this[rW4] = ZJ4(Y, B, I, this, (W, J) => this.#J(W, J), Z);
      this[f40] = k8.CONNECTING;
      this[oW4] = sW4.NOT_SENT;
      this[Xq1] = "blob";
    }
    close(A = undefined, B = undefined) {
      y9.brandCheck(this, k8);
      let Q = "WebSocket.close";
      if (A !== undefined) {
        A = y9.converters["unsigned short"](A, Q, "code", {
          clamp: true
        });
      }
      if (B !== undefined) {
        B = y9.converters.USVString(B, Q, "reason");
      }
      if (A !== undefined) {
        if (A !== 1000 && (A < 3000 || A > 4999)) {
          throw new DOMException("invalid code", "InvalidAccessError");
        }
      }
      let Z = 0;
      if (B !== undefined) {
        Z = Buffer.byteLength(B);
        if (Z > 123) {
          throw new DOMException(`Reason must be less than 123 bytes; received ${Z}`, "SyntaxError");
        }
      }
      b02(this, A, B, Z);
    }
    send(A) {
      y9.brandCheck(this, k8);
      let B = "WebSocket.send";
      y9.argumentLengthCheck(arguments, 1, B);
      A = y9.converters.WebSocketSendData(A, B, "data");
      if (eW4(this)) {
        throw new DOMException("Sent before connected.", "InvalidStateError");
      }
      if (!AJ4(this) || BJ4(this)) {
        return;
      }
      if (typeof A === "string") {
        let Q = Buffer.byteLength(A);
        this.#B += Q;
        this.#G.add(A, () => {
          this.#B -= Q;
        }, Jq1.string);
      } else if (h02.isArrayBuffer(A)) {
        this.#B += A.byteLength;
        this.#G.add(A, () => {
          this.#B -= A.byteLength;
        }, Jq1.arrayBuffer);
      } else if (ArrayBuffer.isView(A)) {
        this.#B += A.byteLength;
        this.#G.add(A, () => {
          this.#B -= A.byteLength;
        }, Jq1.typedArray);
      } else if (f02(A)) {
        this.#B += A.size;
        this.#G.add(A, () => {
          this.#B -= A.size;
        }, Jq1.blob);
      }
    }
    get readyState() {
      y9.brandCheck(this, k8);
      return this[f40];
    }
    get bufferedAmount() {
      y9.brandCheck(this, k8);
      return this.#B;
    }
    get url() {
      y9.brandCheck(this, k8);
      return aW4(this[_02]);
    }
    get extensions() {
      y9.brandCheck(this, k8);
      return this.#Z;
    }
    get protocol() {
      y9.brandCheck(this, k8);
      return this.#Q;
    }
    get onopen() {
      y9.brandCheck(this, k8);
      return this.#A.open;
    }
    set onopen(A) {
      y9.brandCheck(this, k8);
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
    get onerror() {
      y9.brandCheck(this, k8);
      return this.#A.error;
    }
    set onerror(A) {
      y9.brandCheck(this, k8);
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
    get onclose() {
      y9.brandCheck(this, k8);
      return this.#A.close;
    }
    set onclose(A) {
      y9.brandCheck(this, k8);
      if (this.#A.close) {
        this.removeEventListener("close", this.#A.close);
      }
      if (typeof A === "function") {
        this.#A.close = A;
        this.addEventListener("close", A);
      } else {
        this.#A.close = null;
      }
    }
    get onmessage() {
      y9.brandCheck(this, k8);
      return this.#A.message;
    }
    set onmessage(A) {
      y9.brandCheck(this, k8);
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
    get binaryType() {
      y9.brandCheck(this, k8);
      return this[Xq1];
    }
    set binaryType(A) {
      y9.brandCheck(this, k8);
      if (A !== "blob" && A !== "arraybuffer") {
        this[Xq1] = "blob";
      } else {
        this[Xq1] = A;
      }
    }
    #J(A, B) {
      this[x02] = A;
      let Q = new GJ4(this, B);
      Q.on("drain", XJ4);
      Q.on("error", FJ4.bind(this));
      A.socket.ws = this;
      this[tW4] = Q;
      this.#G = new JJ4(A.socket);
      this[f40] = m61.OPEN;
      let Z = A.headersList.get("sec-websocket-extensions");
      if (Z !== null) {
        this.#Z = Z;
      }
      let G = A.headersList.get("sec-websocket-protocol");
      if (G !== null) {
        this.#Q = G;
      }
      v02("open", this);
    }
  }
  k8.CONNECTING = k8.prototype.CONNECTING = m61.CONNECTING;
  k8.OPEN = k8.prototype.OPEN = m61.OPEN;
  k8.CLOSING = k8.prototype.CLOSING = m61.CLOSING;
  k8.CLOSED = k8.prototype.CLOSED = m61.CLOSED;
  Object.defineProperties(k8.prototype, {
    CONNECTING: fk,
    OPEN: fk,
    CLOSING: fk,
    CLOSED: fk,
    url: cC,
    readyState: cC,
    bufferedAmount: cC,
    onopen: cC,
    onerror: cC,
    onclose: cC,
    close: cC,
    onmessage: cC,
    binaryType: cC,
    send: cC,
    extensions: cC,
    protocol: cC,
    [Symbol.toStringTag]: {
      value: "WebSocket",
      writable: false,
      enumerable: false,
      configurable: true
    }
  });
  Object.defineProperties(k8, {
    CONNECTING: fk,
    OPEN: fk,
    CLOSING: fk,
    CLOSED: fk
  });
  y9.converters["sequence<DOMString>"] = y9.sequenceConverter(y9.converters.DOMString);
  y9.converters["DOMString or sequence<DOMString>"] = function (A, B, Q) {
    if (y9.util.Type(A) === "Object" && Symbol.iterator in A) {
      return y9.converters["sequence<DOMString>"](A);
    }
    return y9.converters.DOMString(A, B, Q);
  };
  y9.converters.WebSocketInit = y9.dictionaryConverter([{
    key: "protocols",
    converter: y9.converters["DOMString or sequence<DOMString>"],
    defaultValue: () => new Array(0)
  }, {
    key: "dispatcher",
    converter: y9.converters.any,
    defaultValue: () => YJ4()
  }, {
    key: "headers",
    converter: y9.nullableConverter(y9.converters.HeadersInit)
  }]);
  y9.converters["DOMString or sequence<DOMString> or WebSocketInit"] = function (A) {
    if (y9.util.Type(A) === "Object" && !(Symbol.iterator in A)) {
      return y9.converters.WebSocketInit(A);
    }
    return {
      protocols: y9.converters["DOMString or sequence<DOMString>"](A)
    };
  };
  y9.converters.WebSocketSendData = function (A) {
    if (y9.util.Type(A) === "Object") {
      if (f02(A)) {
        return y9.converters.Blob(A, {
          strict: false
        });
      }
      if (ArrayBuffer.isView(A) || h02.isArrayBuffer(A)) {
        return y9.converters.BufferSource(A);
      }
    }
    return y9.converters.USVString(A);
  };
  function XJ4() {
    this.ws[x02].socket.resume();
  }
  function FJ4(A) {
    let B;
    let Q;
    if (A instanceof WJ4) {
      B = A.reason;
      Q = A.code;
    } else {
      B = A.message;
    }
    v02("error", this, () => new IJ4("error", {
      error: A,
      message: B
    }));
    b02(this, Q);
  }
  g02.exports = {
    WebSocket: k8
  };
}