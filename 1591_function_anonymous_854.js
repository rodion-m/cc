(PK8, xwA) => {
  var {
    defineProperty: _C1,
    getOwnPropertyDescriptor: Mw9,
    getOwnPropertyNames: Ow9
  } = Object;
  var Rw9 = Object.prototype.hasOwnProperty;
  var fR = (A, B) => _C1(A, "name", {
    value: B,
    configurable: true
  });
  var Tw9 = (A, B) => {
    for (var Q in B) {
      _C1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Pw9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Ow9(B)) {
        if (!Rw9.call(A, G) && G !== Q) {
          _C1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Mw9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Sw9 = A => Pw9(_C1({}, "__esModule", {
    value: true
  }), A);
  var RwA = {};
  Tw9(RwA, {
    DEFAULT_UA_APP_ID: () => TwA,
    getUserAgentMiddlewareOptions: () => _wA,
    getUserAgentPlugin: () => fw9,
    resolveUserAgentConfig: () => SwA,
    userAgentMiddleware: () => kwA
  });
  xwA.exports = Sw9(RwA);
  var jw9 = zB();
  var TwA = undefined;
  function PwA(A) {
    if (A === undefined) {
      return true;
    }
    return typeof A === "string" && A.length <= 50;
  }
  fR(PwA, "isValidUserAgentAppId");
  function SwA(A) {
    let B = jw9.normalizeProvider(A.userAgentAppId ?? TwA);
    let {
      customUserAgent: Q
    } = A;
    return Object.assign(A, {
      customUserAgent: typeof Q === "string" ? [[Q]] : Q,
      userAgentAppId: fR(async () => {
        let Z = await B();
        if (!PwA(Z)) {
          let G = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console : A.logger;
          if (typeof Z !== "string") {
            G?.warn("userAgentAppId must be a string or undefined.");
          } else if (Z.length > 50) {
            G?.warn("The provided userAgentAppId exceeds the maximum length of 50 characters.");
          }
        }
        return Z;
      }, "userAgentAppId")
    });
  }
  fR(SwA, "resolveUserAgentConfig");
  var yw9 = Xn();
  var kw9 = jK();
  var kN = MW();
  var _w9 = /\d{12}\.ddb/;
  async function jwA(A, B, Q) {
    if (Q.request?.headers?.["smithy-protocol"] === "rpc-v2-cbor") {
      kN.setFeature(A, "PROTOCOL_RPC_V2_CBOR", "M");
    }
    if (typeof B.retryStrategy === "function") {
      let Y = await B.retryStrategy();
      if (typeof Y.acquireInitialRetryToken === "function") {
        if (Y.constructor?.name?.includes("Adaptive")) {
          kN.setFeature(A, "RETRY_MODE_ADAPTIVE", "F");
        } else {
          kN.setFeature(A, "RETRY_MODE_STANDARD", "E");
        }
      } else {
        kN.setFeature(A, "RETRY_MODE_LEGACY", "D");
      }
    }
    if (typeof B.accountIdEndpointMode === "function") {
      let Y = A.endpointV2;
      if (String(Y?.url?.hostname).match(_w9)) {
        kN.setFeature(A, "ACCOUNT_ID_ENDPOINT", "O");
      }
      switch (await B.accountIdEndpointMode?.()) {
        case "disabled":
          kN.setFeature(A, "ACCOUNT_ID_MODE_DISABLED", "Q");
          break;
        case "preferred":
          kN.setFeature(A, "ACCOUNT_ID_MODE_PREFERRED", "P");
          break;
        case "required":
          kN.setFeature(A, "ACCOUNT_ID_MODE_REQUIRED", "R");
          break;
      }
    }
    let G = A.__smithy_context?.selectedHttpAuthScheme?.identity;
    if (G?.$source) {
      let Y = G;
      if (Y.accountId) {
        kN.setFeature(A, "RESOLVED_ACCOUNT_ID", "T");
      }
      for (let [I, W] of Object.entries(Y.$source ?? {})) {
        kN.setFeature(A, I, W);
      }
    }
  }
  fR(jwA, "checkFeatures");
  var LwA = "user-agent";
  var qe1 = "x-amz-user-agent";
  var MwA = " ";
  var Ne1 = "/";
  var xw9 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w]/g;
  var vw9 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w\#]/g;
  var OwA = "-";
  var bw9 = 1024;
  function ywA(A) {
    let B = "";
    for (let Q in A) {
      let Z = A[Q];
      if (B.length + Z.length + 1 <= bw9) {
        if (B.length) {
          B += "," + Z;
        } else {
          B += Z;
        }
        continue;
      }
      break;
    }
    return B;
  }
  fR(ywA, "encodeFeatures");
  var kwA = fR(A => (B, Q) => async Z => {
    let {
      request: G
    } = Z;
    if (!kw9.HttpRequest.isInstance(G)) {
      return B(Z);
    }
    let {
      headers: Y
    } = G;
    let I = Q?.userAgent?.map(kC1) || [];
    let W = (await A.defaultUserAgentProvider()).map(kC1);
    await jwA(Q, A, Z);
    let J = Q;
    W.push(`m/${ywA(Object.assign({}, Q.__smithy_context?.features, J.__aws_sdk_context?.features))}`);
    let X = A?.customUserAgent?.map(kC1) || [];
    let F = await A.userAgentAppId();
    if (F) {
      W.push(kC1([`app/${F}`]));
    }
    let V = yw9.getUserAgentPrefix();
    let K = (V ? [V] : []).concat([...W, ...I, ...X]).join(MwA);
    let H = [...W.filter(z => z.startsWith("aws-sdk-")), ...X].join(MwA);
    if (A.runtime !== "browser") {
      if (H) {
        Y[qe1] = Y[qe1] ? `${Y[LwA]} ${H}` : H;
      }
      Y[LwA] = K;
    } else {
      Y[qe1] = K;
    }
    return B({
      ...Z,
      request: G
    });
  }, "userAgentMiddleware");
  var kC1 = fR(A => {
    let B = A[0].split(Ne1).map(I => I.replace(xw9, OwA)).join(Ne1);
    let Q = A[1]?.replace(vw9, OwA);
    let Z = B.indexOf(Ne1);
    let G = B.substring(0, Z);
    let Y = B.substring(Z + 1);
    if (G === "api") {
      Y = Y.toLowerCase();
    }
    return [G, Y, Q].filter(I => I && I.length > 0).reduce((I, W, J) => {
      switch (J) {
        case 0:
          return W;
        case 1:
          return `${I}/${W}`;
        default:
          return `${I}#${W}`;
      }
    }, "");
  }, "escapeUserAgent");
  var _wA = {
    name: "getUserAgentMiddleware",
    step: "build",
    priority: "low",
    tags: ["SET_USER_AGENT", "USER_AGENT"],
    override: true
  };
  var fw9 = fR(A => ({
    applyToStack: fR(B => {
      B.add(kwA(A), _wA);
    }, "applyToStack")
  }), "getUserAgentPlugin");
}