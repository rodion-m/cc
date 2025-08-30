(zw8, F02) => {
  var {
    uid: DW4,
    states: g61,
    sentCloseFrameState: Zq1,
    emptyBuffer: CW4,
    opcodes: UW4
  } = zg();
  var {
    kReadyState: u61,
    kSentClose: Gq1,
    kByteParser: Y02,
    kReceivedClose: G02,
    kResponse: I02
  } = x61();
  var {
    fireEvent: EW4,
    failWebsocketConnection: bk,
    isClosing: $W4,
    isClosed: wW4,
    isEstablished: qW4,
    parseExtensions: NW4
  } = f61();
  var {
    channels: Us
  } = ya();
  var {
    CloseEvent: LW4
  } = Ds();
  var {
    makeRequest: MW4
  } = Xs();
  var {
    fetching: OW4
  } = S61();
  var {
    Headers: RW4,
    getHeadersList: TW4
  } = Xg();
  var {
    getDecodeSplit: PW4
  } = $z();
  var {
    WebsocketFrameSend: SW4
  } = Qq1();
  var x40;
  try {
    x40 = X1("node:crypto");
  } catch {}
  function jW4(A, B, Q, Z, G, Y) {
    let I = A;
    I.protocol = A.protocol === "ws:" ? "http:" : "https:";
    let W = MW4({
      urlList: [I],
      client: Q,
      serviceWorkers: "none",
      referrer: "no-referrer",
      mode: "websocket",
      credentials: "include",
      cache: "no-store",
      redirect: "error"
    });
    if (Y.headers) {
      let V = TW4(new RW4(Y.headers));
      W.headersList = V;
    }
    let J = x40.randomBytes(16).toString("base64");
    W.headersList.append("sec-websocket-key", J);
    W.headersList.append("sec-websocket-version", "13");
    for (let V of B) {
      W.headersList.append("sec-websocket-protocol", V);
    }
    let X = "permessage-deflate; client_max_window_bits";
    W.headersList.append("sec-websocket-extensions", X);
    return OW4({
      request: W,
      useParallelQueue: true,
      dispatcher: Y.dispatcher,
      processResponse(V) {
        if (V.type === "error" || V.status !== 101) {
          bk(Z, "Received network error or non-101 status code.");
          return;
        }
        if (B.length !== 0 && !V.headersList.get("Sec-WebSocket-Protocol")) {
          bk(Z, "Server did not respond with sent protocols.");
          return;
        }
        if (V.headersList.get("Upgrade")?.toLowerCase() !== "websocket") {
          bk(Z, "Server did not set Upgrade header to \"websocket\".");
          return;
        }
        if (V.headersList.get("Connection")?.toLowerCase() !== "upgrade") {
          bk(Z, "Server did not set Connection header to \"upgrade\".");
          return;
        }
        let K = V.headersList.get("Sec-WebSocket-Accept");
        let H = x40.createHash("sha1").update(J + DW4).digest("base64");
        if (K !== H) {
          bk(Z, "Incorrect hash received in Sec-WebSocket-Accept header.");
          return;
        }
        let z = V.headersList.get("Sec-WebSocket-Extensions");
        let D;
        if (z !== null) {
          D = NW4(z);
          if (!D.has("permessage-deflate")) {
            bk(Z, "Sec-WebSocket-Extensions header does not match.");
            return;
          }
        }
        let C = V.headersList.get("Sec-WebSocket-Protocol");
        if (C !== null) {
          if (!PW4("sec-websocket-protocol", W.headersList).includes(C)) {
            bk(Z, "Protocol was not set in the opening handshake.");
            return;
          }
        }
        V.socket.on("data", W02);
        V.socket.on("close", J02);
        V.socket.on("error", X02);
        if (Us.open.hasSubscribers) {
          Us.open.publish({
            address: V.socket.address(),
            protocol: C,
            extensions: z
          });
        }
        G(V, D);
      }
    });
  }
  function yW4(A, B, Q, Z) {
    if ($W4(A) || wW4(A)) ;else if (!qW4(A)) {
      bk(A, "Connection was closed before it was established.");
      A[u61] = g61.CLOSING;
    } else if (A[Gq1] === Zq1.NOT_SENT) {
      A[Gq1] = Zq1.PROCESSING;
      let G = new SW4();
      if (B !== undefined && Q === undefined) {
        G.frameData = Buffer.allocUnsafe(2);
        G.frameData.writeUInt16BE(B, 0);
      } else if (B !== undefined && Q !== undefined) {
        G.frameData = Buffer.allocUnsafe(2 + Z);
        G.frameData.writeUInt16BE(B, 0);
        G.frameData.write(Q, 2, "utf-8");
      } else {
        G.frameData = CW4;
      }
      A[I02].socket.write(G.createFrame(UW4.CLOSE));
      A[Gq1] = Zq1.SENT;
      A[u61] = g61.CLOSING;
    } else {
      A[u61] = g61.CLOSING;
    }
  }
  function W02(A) {
    if (!this.ws[Y02].write(A)) {
      this.pause();
    }
  }
  function J02() {
    let {
      ws: A
    } = this;
    let {
      [I02]: B
    } = A;
    B.socket.off("data", W02);
    B.socket.off("close", J02);
    B.socket.off("error", X02);
    let Q = A[Gq1] === Zq1.SENT && A[G02];
    let Z = 1005;
    let G = "";
    let Y = A[Y02].closingInfo;
    if (Y && !Y.error) {
      Z = Y.code ?? 1005;
      G = Y.reason;
    } else if (!A[G02]) {
      Z = 1006;
    }
    A[u61] = g61.CLOSED;
    EW4("close", A, (I, W) => new LW4(I, W), {
      wasClean: Q,
      code: Z,
      reason: G
    });
    if (Us.close.hasSubscribers) {
      Us.close.publish({
        websocket: A,
        code: Z,
        reason: G
      });
    }
  }
  function X02(A) {
    let {
      ws: B
    } = this;
    B[u61] = g61.CLOSING;
    if (Us.socketError.hasSubscribers) {
      Us.socketError.publish(A);
    }
    this.destroy();
  }
  F02.exports = {
    establishWebSocketConnection: jW4,
    closeWebSocketConnection: yW4
  };
}