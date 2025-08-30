(vM8, lZ2) => {
  var {
    defineProperty: _N1,
    getOwnPropertyDescriptor: ML4,
    getOwnPropertyNames: OL4
  } = Object;
  var RL4 = Object.prototype.hasOwnProperty;
  var o80 = (A, B) => _N1(A, "name", {
    value: B,
    configurable: true
  });
  var TL4 = (A, B) => {
    for (var Q in B) {
      _N1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var PL4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of OL4(B)) {
        if (!RL4.call(A, G) && G !== Q) {
          _N1(A, G, {
            get: () => B[G],
            enumerable: !(Z = ML4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var SL4 = A => PL4(_N1({}, "__esModule", {
    value: true
  }), A);
  var mZ2 = {};
  TL4(mZ2, {
    getLoggerPlugin: () => jL4,
    loggerMiddleware: () => dZ2,
    loggerMiddlewareOptions: () => cZ2
  });
  lZ2.exports = SL4(mZ2);
  var dZ2 = o80(() => (A, B) => async Q => {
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
  var cZ2 = {
    name: "loggerMiddleware",
    tags: ["LOGGER"],
    step: "initialize",
    override: true
  };
  var jL4 = o80(A => ({
    applyToStack: o80(B => {
      B.add(dZ2(), cZ2);
    }, "applyToStack")
  }), "getLoggerPlugin");
}