(TC8, ovA) => {
  var {
    defineProperty: JE1,
    getOwnPropertyDescriptor: fl9,
    getOwnPropertyNames: hl9
  } = Object;
  var gl9 = Object.prototype.hasOwnProperty;
  var mA0 = (A, B) => JE1(A, "name", {
    value: B,
    configurable: true
  });
  var ul9 = (A, B) => {
    for (var Q in B) {
      JE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var ml9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of hl9(B)) {
        if (!gl9.call(A, G) && G !== Q) {
          JE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = fl9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var dl9 = A => ml9(JE1({}, "__esModule", {
    value: true
  }), A);
  var avA = {};
  ul9(avA, {
    getLoggerPlugin: () => cl9,
    loggerMiddleware: () => svA,
    loggerMiddlewareOptions: () => rvA
  });
  ovA.exports = dl9(avA);
  var svA = mA0(() => (A, B) => async Q => {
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
  var rvA = {
    name: "loggerMiddleware",
    tags: ["LOGGER"],
    step: "initialize",
    override: true
  };
  var cl9 = mA0(A => ({
    applyToStack: mA0(B => {
      B.add(svA(), rvA);
    }, "applyToStack")
  }), "getLoggerPlugin");
}