(YP8, bC2) => {
  var {
    defineProperty: KM1,
    getOwnPropertyDescriptor: fu4,
    getOwnPropertyNames: hu4
  } = Object;
  var gu4 = Object.prototype.hasOwnProperty;
  var lT = (A, B) => KM1(A, "name", {
    value: B,
    configurable: true
  });
  var uu4 = (A, B) => {
    for (var Q in B) {
      KM1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var mu4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of hu4(B)) {
        if (!gu4.call(A, G) && G !== Q) {
          KM1(A, G, {
            get: () => B[G],
            enumerable: !(Z = fu4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var du4 = A => mu4(KM1({}, "__esModule", {
    value: true
  }), A);
  var PC2 = {};
  uu4(PC2, {
    DEFAULT_UA_APP_ID: () => SC2,
    getUserAgentMiddlewareOptions: () => vC2,
    getUserAgentPlugin: () => ru4,
    resolveUserAgentConfig: () => yC2,
    userAgentMiddleware: () => xC2
  });
  bC2.exports = du4(PC2);
  var cu4 = zB();
  var SC2 = undefined;
  function jC2(A) {
    if (A === undefined) {
      return true;
    }
    return typeof A === "string" && A.length <= 50;
  }
  lT(jC2, "isValidUserAgentAppId");
  function yC2(A) {
    let B = cu4.normalizeProvider(A.userAgentAppId ?? SC2);
    let {
      customUserAgent: Q
    } = A;
    return Object.assign(A, {
      customUserAgent: typeof Q === "string" ? [[Q]] : Q,
      userAgentAppId: lT(async () => {
        let Z = await B();
        if (!jC2(Z)) {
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
  lT(yC2, "resolveUserAgentConfig");
  var lu4 = n51();
  var pu4 = bz();
  var TL = iK();
  var iu4 = /\d{12}\.ddb/;
  async function kC2(A, B, Q) {
    if (Q.request?.headers?.["smithy-protocol"] === "rpc-v2-cbor") {
      TL.setFeature(A, "PROTOCOL_RPC_V2_CBOR", "M");
    }
    if (typeof B.retryStrategy === "function") {
      let Y = await B.retryStrategy();
      if (typeof Y.acquireInitialRetryToken === "function") {
        if (Y.constructor?.name?.includes("Adaptive")) {
          TL.setFeature(A, "RETRY_MODE_ADAPTIVE", "F");
        } else {
          TL.setFeature(A, "RETRY_MODE_STANDARD", "E");
        }
      } else {
        TL.setFeature(A, "RETRY_MODE_LEGACY", "D");
      }
    }
    if (typeof B.accountIdEndpointMode === "function") {
      let Y = A.endpointV2;
      if (String(Y?.url?.hostname).match(iu4)) {
        TL.setFeature(A, "ACCOUNT_ID_ENDPOINT", "O");
      }
      switch (await B.accountIdEndpointMode?.()) {
        case "disabled":
          TL.setFeature(A, "ACCOUNT_ID_MODE_DISABLED", "Q");
          break;
        case "preferred":
          TL.setFeature(A, "ACCOUNT_ID_MODE_PREFERRED", "P");
          break;
        case "required":
          TL.setFeature(A, "ACCOUNT_ID_MODE_REQUIRED", "R");
          break;
      }
    }
    let G = A.__smithy_context?.selectedHttpAuthScheme?.identity;
    if (G?.$source) {
      let Y = G;
      if (Y.accountId) {
        TL.setFeature(A, "RESOLVED_ACCOUNT_ID", "T");
      }
      for (let [I, W] of Object.entries(Y.$source ?? {})) {
        TL.setFeature(A, I, W);
      }
    }
  }
  lT(kC2, "checkFeatures");
  var OC2 = "user-agent";
  var AG0 = "x-amz-user-agent";
  var RC2 = " ";
  var BG0 = "/";
  var nu4 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w]/g;
  var au4 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w\#]/g;
  var TC2 = "-";
  var su4 = 1024;
  function _C2(A) {
    let B = "";
    for (let Q in A) {
      let Z = A[Q];
      if (B.length + Z.length + 1 <= su4) {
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
  lT(_C2, "encodeFeatures");
  var xC2 = lT(A => (B, Q) => async Z => {
    let {
      request: G
    } = Z;
    if (!pu4.HttpRequest.isInstance(G)) {
      return B(Z);
    }
    let {
      headers: Y
    } = G;
    let I = Q?.userAgent?.map(VM1) || [];
    let W = (await A.defaultUserAgentProvider()).map(VM1);
    await kC2(Q, A, Z);
    let J = Q;
    W.push(`m/${_C2(Object.assign({}, Q.__smithy_context?.features, J.__aws_sdk_context?.features))}`);
    let X = A?.customUserAgent?.map(VM1) || [];
    let F = await A.userAgentAppId();
    if (F) {
      W.push(VM1([`app/${F}`]));
    }
    let V = lu4.getUserAgentPrefix();
    let K = (V ? [V] : []).concat([...W, ...I, ...X]).join(RC2);
    let H = [...W.filter(z => z.startsWith("aws-sdk-")), ...X].join(RC2);
    if (A.runtime !== "browser") {
      if (H) {
        Y[AG0] = Y[AG0] ? `${Y[OC2]} ${H}` : H;
      }
      Y[OC2] = K;
    } else {
      Y[AG0] = K;
    }
    return B({
      ...Z,
      request: G
    });
  }, "userAgentMiddleware");
  var VM1 = lT(A => {
    let B = A[0].split(BG0).map(I => I.replace(nu4, TC2)).join(BG0);
    let Q = A[1]?.replace(au4, TC2);
    let Z = B.indexOf(BG0);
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
  var vC2 = {
    name: "getUserAgentMiddleware",
    step: "build",
    priority: "low",
    tags: ["SET_USER_AGENT", "USER_AGENT"],
    override: true
  };
  var ru4 = lT(A => ({
    applyToStack: lT(B => {
      B.add(xC2(A), vC2);
    }, "applyToStack")
  }), "getUserAgentPlugin");
}