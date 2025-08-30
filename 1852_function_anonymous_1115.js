(Kw8, B02) => {
  var {
    kReadyState: v61,
    kController: aI4,
    kResponse: sI4,
    kBinaryType: rI4,
    kWebSocketURL: oI4
  } = x61();
  var {
    states: b61,
    opcodes: vk
  } = zg();
  var {
    ErrorEvent: tI4,
    createFastMessageEvent: eI4
  } = Ds();
  var {
    isUtf8: AW4
  } = X1("node:buffer");
  var {
    collectASequenceOfCodePointsFast: BW4,
    removeHTTPWhitespace: n12
  } = gK();
  function QW4(A) {
    return A[v61] === b61.CONNECTING;
  }
  function ZW4(A) {
    return A[v61] === b61.OPEN;
  }
  function GW4(A) {
    return A[v61] === b61.CLOSING;
  }
  function YW4(A) {
    return A[v61] === b61.CLOSED;
  }
  function k40(A, B, Q = (G, Y) => new Event(G, Y), Z = {}) {
    let G = Q(A, Z);
    B.dispatchEvent(G);
  }
  function IW4(A, B, Q) {
    if (A[v61] !== b61.OPEN) {
      return;
    }
    let Z;
    if (B === vk.TEXT) {
      try {
        Z = A02(Q);
      } catch {
        s12(A, "Received invalid UTF-8 in text frame.");
        return;
      }
    } else if (B === vk.BINARY) {
      if (A[rI4] === "blob") {
        Z = new Blob([Q]);
      } else {
        Z = WW4(Q);
      }
    }
    k40("message", A, eI4, {
      origin: A[oI4].origin,
      data: Z
    });
  }
  function WW4(A) {
    if (A.byteLength === A.buffer.byteLength) {
      return A.buffer;
    }
    return A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength);
  }
  function JW4(A) {
    if (A.length === 0) {
      return false;
    }
    for (let B = 0; B < A.length; ++B) {
      let Q = A.charCodeAt(B);
      if (Q < 33 || Q > 126 || Q === 34 || Q === 40 || Q === 41 || Q === 44 || Q === 47 || Q === 58 || Q === 59 || Q === 60 || Q === 61 || Q === 62 || Q === 63 || Q === 64 || Q === 91 || Q === 92 || Q === 93 || Q === 123 || Q === 125) {
        return false;
      }
    }
    return true;
  }
  function XW4(A) {
    if (A >= 1000 && A < 1015) {
      return A !== 1004 && A !== 1005 && A !== 1006;
    }
    return A >= 3000 && A <= 4999;
  }
  function s12(A, B) {
    let {
      [aI4]: Q,
      [sI4]: Z
    } = A;
    Q.abort();
    if (Z?.socket && !Z.socket.destroyed) {
      Z.socket.destroy();
    }
    if (B) {
      k40("error", A, (G, Y) => new tI4(G, Y), {
        error: new Error(B),
        message: B
      });
    }
  }
  function r12(A) {
    return A === vk.CLOSE || A === vk.PING || A === vk.PONG;
  }
  function o12(A) {
    return A === vk.CONTINUATION;
  }
  function t12(A) {
    return A === vk.TEXT || A === vk.BINARY;
  }
  function FW4(A) {
    return t12(A) || o12(A) || r12(A);
  }
  function VW4(A) {
    let B = {
      position: 0
    };
    let Q = new Map();
    while (B.position < A.length) {
      let Z = BW4(";", A, B);
      let [G, Y = ""] = Z.split("=");
      Q.set(n12(G, true, false), n12(Y, false, true));
      B.position++;
    }
    return Q;
  }
  function KW4(A) {
    for (let B = 0; B < A.length; B++) {
      let Q = A.charCodeAt(B);
      if (Q < 48 || Q > 57) {
        return false;
      }
    }
    return true;
  }
  var e12 = typeof process.versions.icu === "string";
  var a12 = e12 ? new TextDecoder("utf-8", {
    fatal: true
  }) : undefined;
  var A02 = e12 ? a12.decode.bind(a12) : function (A) {
    if (AW4(A)) {
      return A.toString("utf-8");
    }
    throw new TypeError("Invalid utf-8 received.");
  };
  B02.exports = {
    isConnecting: QW4,
    isEstablished: ZW4,
    isClosing: GW4,
    isClosed: YW4,
    fireEvent: k40,
    isValidSubprotocol: JW4,
    isValidStatusCode: XW4,
    failWebsocketConnection: s12,
    websocketMessageReceived: IW4,
    utf8Decode: A02,
    isControlFrame: r12,
    isContinuationFrame: o12,
    isTextBinaryFrame: t12,
    isValidOpcode: FW4,
    parseExtensions: VW4,
    isValidClientWindowBits: KW4
  };
}