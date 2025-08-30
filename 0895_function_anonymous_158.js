qu0 => {
  Object.defineProperty(qu0, "__esModule", {
    value: true
  });
  var xc1 = rD();
  var $u0 = _21();
  var $IQ = f21();
  var wIQ = oD();
  function vc1(A, B) {
    return A(B.stack || "", 1);
  }
  function wu0(A, B) {
    let Q = {
      type: B.name || B.constructor.name,
      value: B.message
    };
    let Z = vc1(A, B);
    if (Z.length) {
      Q.stacktrace = {
        frames: Z
      };
    }
    return Q;
  }
  function qIQ(A) {
    if ("name" in A && typeof A.name === "string") {
      let B = `'${A.name}' captured as exception`;
      if ("message" in A && typeof A.message === "string") {
        B += ` with message '${A.message}'`;
      }
      return B;
    } else if ("message" in A && typeof A.message === "string") {
      return A.message;
    } else {
      return `Object captured as exception with keys: ${wIQ.extractExceptionKeysForMessage(A)}`;
    }
  }
  function NIQ(A, B, Q, Z) {
    let G = typeof A === "function" ? A().getClient() : A;
    let Y = Q;
    let W = Z && Z.data && Z.data.mechanism || {
      handled: true,
      type: "generic"
    };
    let J;
    if (!xc1.isError(Q)) {
      if (xc1.isPlainObject(Q)) {
        let F = G && G.getOptions().normalizeDepth;
        J = {
          __serialized__: $IQ.normalizeToSize(Q, F)
        };
        let V = qIQ(Q);
        Y = Z && Z.syntheticException || new Error(V);
        Y.message = V;
      } else {
        Y = Z && Z.syntheticException || new Error(Q);
        Y.message = Q;
      }
      W.synthetic = true;
    }
    let X = {
      exception: {
        values: [wu0(B, Y)]
      }
    };
    if (J) {
      X.extra = J;
    }
    $u0.addExceptionTypeValue(X, undefined, undefined);
    $u0.addExceptionMechanism(X, W);
    return {
      ...X,
      event_id: Z && Z.event_id
    };
  }
  function LIQ(A, B, Q = "info", Z, G) {
    let Y = {
      event_id: Z && Z.event_id,
      level: Q
    };
    if (G && Z && Z.syntheticException) {
      let I = vc1(A, Z.syntheticException);
      if (I.length) {
        Y.exception = {
          values: [{
            value: B,
            stacktrace: {
              frames: I
            }
          }]
        };
      }
    }
    if (xc1.isParameterizedString(B)) {
      let {
        __sentry_template_string__: I,
        __sentry_template_values__: W
      } = B;
      Y.logentry = {
        message: I,
        params: W
      };
      return Y;
    }
    Y.message = B;
    return Y;
  }
  qu0.eventFromMessage = LIQ;
  qu0.eventFromUnknownInput = NIQ;
  qu0.exceptionFromError = wu0;
  qu0.parseStackFrames = vc1;
}