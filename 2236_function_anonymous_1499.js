(tl8, Sh2) => {
  var {
    defineProperty: gP1,
    getOwnPropertyDescriptor: mG6,
    getOwnPropertyNames: dG6
  } = Object;
  var cG6 = Object.prototype.hasOwnProperty;
  var I31 = (A, B) => gP1(A, "name", {
    value: B,
    configurable: true
  });
  var lG6 = (A, B) => {
    for (var Q in B) {
      gP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var pG6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of dG6(B)) {
        if (!cG6.call(A, G) && G !== Q) {
          gP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = mG6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var iG6 = A => pG6(gP1({}, "__esModule", {
    value: true
  }), A);
  var Nh2 = {};
  lG6(Nh2, {
    eventStreamHandlingMiddleware: () => Oh2,
    eventStreamHandlingMiddlewareOptions: () => Rh2,
    eventStreamHeaderMiddleware: () => Th2,
    eventStreamHeaderMiddlewareOptions: () => Ph2,
    getEventStreamPlugin: () => nG6,
    resolveEventStreamConfig: () => Lh2
  });
  Sh2.exports = iG6(Nh2);
  function Lh2(A) {
    let {
      signer: B,
      signer: Q
    } = A;
    let Z = Object.assign(A, {
      eventSigner: B,
      messageSigner: Q
    });
    let G = Z.eventStreamPayloadHandlerProvider(Z);
    return Object.assign(Z, {
      eventStreamPayloadHandler: G
    });
  }
  I31(Lh2, "resolveEventStreamConfig");
  var Mh2 = qh2();
  var Oh2 = I31(A => (B, Q) => async Z => {
    let {
      request: G
    } = Z;
    if (!Mh2.HttpRequest.isInstance(G)) {
      return B(Z);
    }
    return A.eventStreamPayloadHandler.handle(B, Z, Q);
  }, "eventStreamHandlingMiddleware");
  var Rh2 = {
    tags: ["EVENT_STREAM", "SIGNATURE", "HANDLE"],
    name: "eventStreamHandlingMiddleware",
    relation: "after",
    toMiddleware: "awsAuthMiddleware",
    override: true
  };
  var Th2 = I31(A => async B => {
    let {
      request: Q
    } = B;
    if (!Mh2.HttpRequest.isInstance(Q)) {
      return A(B);
    }
    Q.headers = {
      ...Q.headers,
      "content-type": "application/vnd.amazon.eventstream",
      "x-amz-content-sha256": "STREAMING-AWS4-HMAC-SHA256-EVENTS"
    };
    return A({
      ...B,
      request: Q
    });
  }, "eventStreamHeaderMiddleware");
  var Ph2 = {
    step: "build",
    tags: ["EVENT_STREAM", "HEADER", "CONTENT_TYPE", "CONTENT_SHA256"],
    name: "eventStreamHeaderMiddleware",
    override: true
  };
  var nG6 = I31(A => ({
    applyToStack: I31(B => {
      B.addRelativeTo(Oh2(A), Rh2);
      B.add(Th2, Ph2);
    }, "applyToStack")
  }), "getEventStreamPlugin");
}