(EN8, Z22) => {
  var {
    defineProperty: Pq1,
    getOwnPropertyDescriptor: nX4,
    getOwnPropertyNames: aX4
  } = Object;
  var sX4 = Object.prototype.hasOwnProperty;
  var t40 = (A, B) => Pq1(A, "name", {
    value: B,
    configurable: true
  });
  var rX4 = (A, B) => {
    for (var Q in B) {
      Pq1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var oX4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of aX4(B)) {
        if (!sX4.call(A, G) && G !== Q) {
          Pq1(A, G, {
            get: () => B[G],
            enumerable: !(Z = nX4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var tX4 = A => oX4(Pq1({}, "__esModule", {
    value: true
  }), A);
  var A22 = {};
  rX4(A22, {
    getLoggerPlugin: () => eX4,
    loggerMiddleware: () => B22,
    loggerMiddlewareOptions: () => Q22
  });
  Z22.exports = tX4(A22);
  var B22 = t40(() => (A, B) => async Q => {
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
  var Q22 = {
    name: "loggerMiddleware",
    tags: ["LOGGER"],
    step: "initialize",
    override: true
  };
  var eX4 = t40(A => ({
    applyToStack: t40(B => {
      B.add(B22(), Q22);
    }, "applyToStack")
  }), "getLoggerPlugin");
}