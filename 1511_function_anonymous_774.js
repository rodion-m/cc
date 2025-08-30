(iX8, DKA) => {
  var {
    defineProperty: HD1,
    getOwnPropertyDescriptor: NW9,
    getOwnPropertyNames: LW9
  } = Object;
  var MW9 = Object.prototype.hasOwnProperty;
  var fo1 = (A, B) => HD1(A, "name", {
    value: B,
    configurable: true
  });
  var OW9 = (A, B) => {
    for (var Q in B) {
      HD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var RW9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of LW9(B)) {
        if (!MW9.call(A, G) && G !== Q) {
          HD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = NW9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var TW9 = A => RW9(HD1({}, "__esModule", {
    value: true
  }), A);
  var KKA = {};
  OW9(KKA, {
    getLoggerPlugin: () => PW9,
    loggerMiddleware: () => HKA,
    loggerMiddlewareOptions: () => zKA
  });
  DKA.exports = TW9(KKA);
  var HKA = fo1(() => (A, B) => async Q => {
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
  var zKA = {
    name: "loggerMiddleware",
    tags: ["LOGGER"],
    step: "initialize",
    override: true
  };
  var PW9 = fo1(A => ({
    applyToStack: fo1(B => {
      B.add(HKA(), zKA);
    }, "applyToStack")
  }), "getLoggerPlugin");
}