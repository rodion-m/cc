(QF8, VHA) => {
  var {
    defineProperty: MD1,
    getOwnPropertyDescriptor: hJ9,
    getOwnPropertyNames: gJ9
  } = Object;
  var uJ9 = Object.prototype.hasOwnProperty;
  var OD1 = (A, B) => MD1(A, "name", {
    value: B,
    configurable: true
  });
  var mJ9 = (A, B) => {
    for (var Q in B) {
      MD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var dJ9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of gJ9(B)) {
        if (!uJ9.call(A, G) && G !== Q) {
          MD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = hJ9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var cJ9 = A => dJ9(MD1({}, "__esModule", {
    value: true
  }), A);
  var YHA = {};
  mJ9(YHA, {
    deserializerMiddleware: () => IHA,
    deserializerMiddlewareOption: () => JHA,
    getSerdePlugin: () => FHA,
    serializerMiddleware: () => WHA,
    serializerMiddlewareOption: () => XHA
  });
  VHA.exports = cJ9(YHA);
  var lJ9 = GHA();
  var IHA = OD1((A, B) => (Q, Z) => async G => {
    let {
      response: Y
    } = await Q(G);
    try {
      let I = await B(Y, A);
      return {
        response: Y,
        output: I
      };
    } catch (I) {
      Object.defineProperty(I, "$response", {
        value: Y
      });
      if (!("$metadata" in I)) {
        try {
          I.message += `
  Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.`;
        } catch (J) {
          if (!Z.logger || Z.logger?.constructor?.name === "NoOpLogger") {
            console.warn("Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.");
          } else {
            Z.logger?.warn?.("Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.");
          }
        }
        if (typeof I.$responseBodyText !== "undefined") {
          if (I.$response) {
            I.$response.body = I.$responseBodyText;
          }
        }
        try {
          if (lJ9.HttpResponse.isInstance(Y)) {
            let {
              headers: J = {}
            } = Y;
            let X = Object.entries(J);
            I.$metadata = {
              httpStatusCode: Y.statusCode,
              requestId: uo1(/^x-[\w-]+-request-?id$/, X),
              extendedRequestId: uo1(/^x-[\w-]+-id-2$/, X),
              cfId: uo1(/^x-[\w-]+-cf-id$/, X)
            };
          }
        } catch (J) {}
      }
      throw I;
    }
  }, "deserializerMiddleware");
  var uo1 = OD1((A, B) => {
    return (B.find(([Q]) => {
      return Q.match(A);
    }) || [undefined, undefined])[1];
  }, "findHeader");
  var WHA = OD1((A, B) => (Q, Z) => async G => {
    let Y = A;
    let I = Z.endpointV2?.url && Y.urlParser ? async () => Y.urlParser(Z.endpointV2.url) : Y.endpoint;
    if (!I) {
      throw new Error("No valid endpoint provider available.");
    }
    let W = await B(G.input, {
      ...A,
      endpoint: I
    });
    return Q({
      ...G,
      request: W
    });
  }, "serializerMiddleware");
  var JHA = {
    name: "deserializerMiddleware",
    step: "deserialize",
    tags: ["DESERIALIZER"],
    override: true
  };
  var XHA = {
    name: "serializerMiddleware",
    step: "serialize",
    tags: ["SERIALIZER"],
    override: true
  };
  function FHA(A, B, Q) {
    return {
      applyToStack: Z => {
        Z.add(IHA(A, Q), JHA);
        Z.add(WHA(A, B), XHA);
      }
    };
  }
  OD1(FHA, "getSerdePlugin");
}