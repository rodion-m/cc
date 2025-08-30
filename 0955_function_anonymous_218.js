zc0 => {
  Object.defineProperty(zc0, "__esModule", {
    value: true
  });
  var Fc0 = EA();
  var Vc0 = JR();
  var NUQ = DK();
  var _l1 = {
    include: {
      cookies: true,
      data: true,
      headers: true,
      ip: false,
      query_string: true,
      url: true,
      user: {
        id: true,
        username: true,
        email: true
      }
    },
    transactionNamingScheme: "methodPath"
  };
  var Kc0 = "RequestData";
  var LUQ = (A = {}) => {
    let B = Fc0.addRequestDataToEvent;
    let Q = {
      ..._l1,
      ...A,
      include: {
        method: true,
        ..._l1.include,
        ...A.include,
        user: A.include && typeof A.include.user === "boolean" ? A.include.user : {
          ..._l1.include.user,
          ...(A.include || {}).user
        }
      }
    };
    return {
      name: Kc0,
      setupOnce() {},
      processEvent(Z, G, Y) {
        let {
          transactionNamingScheme: I
        } = Q;
        let {
          sdkProcessingMetadata: W = {}
        } = Z;
        let J = W.request;
        if (!J) {
          return Z;
        }
        let X = W.requestDataOptionsFromExpressHandler || W.requestDataOptionsFromGCPWrapper || OUQ(Q);
        let F = B(Z, J, X);
        if (Z.type === "transaction" || I === "handler") {
          return F;
        }
        let K = J._sentryTransaction;
        if (K) {
          let H = NUQ.spanToJSON(K).description || "";
          let z = RUQ(Y) === "sentry.javascript.nextjs" ? H.startsWith("/api") : I !== "path";
          let [D] = Fc0.extractPathForTransaction(J, {
            path: true,
            method: z,
            customRoute: H
          });
          F.transaction = D;
        }
        return F;
      }
    };
  };
  var Hc0 = Vc0.defineIntegration(LUQ);
  var MUQ = Vc0.convertIntegrationFnToClass(Kc0, Hc0);
  function OUQ(A) {
    let {
      transactionNamingScheme: B,
      include: {
        ip: Q,
        user: Z,
        ...G
      }
    } = A;
    let Y = [];
    for (let [W, J] of Object.entries(G)) {
      if (J) {
        Y.push(W);
      }
    }
    let I;
    if (Z === undefined) {
      I = true;
    } else if (typeof Z === "boolean") {
      I = Z;
    } else {
      let W = [];
      for (let [J, X] of Object.entries(Z)) {
        if (X) {
          W.push(J);
        }
      }
      I = W;
    }
    return {
      include: {
        ip: Q,
        user: I,
        request: Y.length !== 0 ? Y : undefined,
        transaction: B
      }
    };
  }
  function RUQ(A) {
    try {
      return A.getOptions()._metadata.sdk.name;
    } catch (B) {
      return;
    }
  }
  zc0.RequestData = MUQ;
  zc0.requestDataIntegration = Hc0;
}