(RT8, iz2) => {
  var {
    defineProperty: iL1,
    getOwnPropertyDescriptor: Vh4,
    getOwnPropertyNames: Kh4
  } = Object;
  var Hh4 = Object.prototype.hasOwnProperty;
  var RZ0 = (A, B) => iL1(A, "name", {
    value: B,
    configurable: true
  });
  var zh4 = (A, B) => {
    for (var Q in B) {
      iL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Dh4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Kh4(B)) {
        if (!Hh4.call(A, G) && G !== Q) {
          iL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Vh4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Ch4 = A => Dh4(iL1({}, "__esModule", {
    value: true
  }), A);
  var cz2 = {};
  zh4(cz2, {
    getLoggerPlugin: () => Uh4,
    loggerMiddleware: () => lz2,
    loggerMiddlewareOptions: () => pz2
  });
  iz2.exports = Ch4(cz2);
  var lz2 = RZ0(() => (A, B) => async Q => {
    try {
      let Z = await A(Q);
      let {
        clientName: G,
        commandName: Y,
        logger: I,
        dynamoDbDocumentClientOptions: W = {}
      } = B;
      let {
        overrideInputFilterSensitiveLog: J,
        overrideOutputFilterSensitiveLog: X
      } = W;
      let F = J ?? B.inputFilterSensitiveLog;
      let V = X ?? B.outputFilterSensitiveLog;
      let {
        $metadata: K,
        ...H
      } = Z.output;
      I?.info?.({
        clientName: G,
        commandName: Y,
        input: F(Q.input),
        output: V(H),
        metadata: K
      });
      return Z;
    } catch (Z) {
      let {
        clientName: G,
        commandName: Y,
        logger: I,
        dynamoDbDocumentClientOptions: W = {}
      } = B;
      let {
        overrideInputFilterSensitiveLog: J
      } = W;
      let X = J ?? B.inputFilterSensitiveLog;
      I?.error?.({
        clientName: G,
        commandName: Y,
        input: X(Q.input),
        error: Z,
        metadata: Z.$metadata
      });
      throw Z;
    }
  }, "loggerMiddleware");
  var pz2 = {
    name: "loggerMiddleware",
    tags: ["LOGGER"],
    step: "initialize",
    override: true
  };
  var Uh4 = RZ0(A => ({
    applyToStack: RZ0(B => {
      B.add(lz2(), pz2);
    }, "applyToStack")
  }), "getLoggerPlugin");
}