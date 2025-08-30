(XU8, YgA) => {
  var {
    defineProperty: uE1,
    getOwnPropertyDescriptor: Bs9,
    getOwnPropertyNames: Qs9
  } = Object;
  var Zs9 = Object.prototype.hasOwnProperty;
  var iR = (A, B) => uE1(A, "name", {
    value: B,
    configurable: true
  });
  var Gs9 = (A, B) => {
    for (var Q in B) {
      uE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Ys9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Qs9(B)) {
        if (!Zs9.call(A, G) && G !== Q) {
          uE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Bs9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Is9 = A => Ys9(uE1({}, "__esModule", {
    value: true
  }), A);
  var ohA = {};
  Gs9(ohA, {
    DEFAULT_UA_APP_ID: () => thA,
    getUserAgentMiddlewareOptions: () => GgA,
    getUserAgentPlugin: () => zs9,
    resolveUserAgentConfig: () => AgA,
    userAgentMiddleware: () => ZgA
  });
  YgA.exports = Is9(ohA);
  var Ws9 = zB();
  var thA = undefined;
  function ehA(A) {
    if (A === undefined) {
      return true;
    }
    return typeof A === "string" && A.length <= 50;
  }
  iR(ehA, "isValidUserAgentAppId");
  function AgA(A) {
    let B = Ws9.normalizeProvider(A.userAgentAppId ?? thA);
    let {
      customUserAgent: Q
    } = A;
    return Object.assign(A, {
      customUserAgent: typeof Q === "string" ? [[Q]] : Q,
      userAgentAppId: iR(async () => {
        let Z = await B();
        if (!ehA(Z)) {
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
  iR(AgA, "resolveUserAgentConfig");
  var Js9 = pn();
  var Xs9 = cbA();
  var cN = OW();
  var Fs9 = /\d{12}\.ddb/;
  async function BgA(A, B, Q) {
    if (Q.request?.headers?.["smithy-protocol"] === "rpc-v2-cbor") {
      cN.setFeature(A, "PROTOCOL_RPC_V2_CBOR", "M");
    }
    if (typeof B.retryStrategy === "function") {
      let Y = await B.retryStrategy();
      if (typeof Y.acquireInitialRetryToken === "function") {
        if (Y.constructor?.name?.includes("Adaptive")) {
          cN.setFeature(A, "RETRY_MODE_ADAPTIVE", "F");
        } else {
          cN.setFeature(A, "RETRY_MODE_STANDARD", "E");
        }
      } else {
        cN.setFeature(A, "RETRY_MODE_LEGACY", "D");
      }
    }
    if (typeof B.accountIdEndpointMode === "function") {
      let Y = A.endpointV2;
      if (String(Y?.url?.hostname).match(Fs9)) {
        cN.setFeature(A, "ACCOUNT_ID_ENDPOINT", "O");
      }
      switch (await B.accountIdEndpointMode?.()) {
        case "disabled":
          cN.setFeature(A, "ACCOUNT_ID_MODE_DISABLED", "Q");
          break;
        case "preferred":
          cN.setFeature(A, "ACCOUNT_ID_MODE_PREFERRED", "P");
          break;
        case "required":
          cN.setFeature(A, "ACCOUNT_ID_MODE_REQUIRED", "R");
          break;
      }
    }
    let G = A.__smithy_context?.selectedHttpAuthScheme?.identity;
    if (G?.$source) {
      let Y = G;
      if (Y.accountId) {
        cN.setFeature(A, "RESOLVED_ACCOUNT_ID", "T");
      }
      for (let [I, W] of Object.entries(Y.$source ?? {})) {
        cN.setFeature(A, I, W);
      }
    }
  }
  iR(BgA, "checkFeatures");
  var ahA = "user-agent";
  var U20 = "x-amz-user-agent";
  var shA = " ";
  var E20 = "/";
  var Vs9 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w]/g;
  var Ks9 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w\#]/g;
  var rhA = "-";
  var Hs9 = 1024;
  function QgA(A) {
    let B = "";
    for (let Q in A) {
      let Z = A[Q];
      if (B.length + Z.length + 1 <= Hs9) {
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
  iR(QgA, "encodeFeatures");
  var ZgA = iR(A => (B, Q) => async Z => {
    let {
      request: G
    } = Z;
    if (!Xs9.HttpRequest.isInstance(G)) {
      return B(Z);
    }
    let {
      headers: Y
    } = G;
    let I = Q?.userAgent?.map(gE1) || [];
    let W = (await A.defaultUserAgentProvider()).map(gE1);
    await BgA(Q, A, Z);
    let J = Q;
    W.push(`m/${QgA(Object.assign({}, Q.__smithy_context?.features, J.__aws_sdk_context?.features))}`);
    let X = A?.customUserAgent?.map(gE1) || [];
    let F = await A.userAgentAppId();
    if (F) {
      W.push(gE1([`app/${F}`]));
    }
    let V = Js9.getUserAgentPrefix();
    let K = (V ? [V] : []).concat([...W, ...I, ...X]).join(shA);
    let H = [...W.filter(z => z.startsWith("aws-sdk-")), ...X].join(shA);
    if (A.runtime !== "browser") {
      if (H) {
        Y[U20] = Y[U20] ? `${Y[ahA]} ${H}` : H;
      }
      Y[ahA] = K;
    } else {
      Y[U20] = K;
    }
    return B({
      ...Z,
      request: G
    });
  }, "userAgentMiddleware");
  var gE1 = iR(A => {
    let B = A[0].split(E20).map(I => I.replace(Vs9, rhA)).join(E20);
    let Q = A[1]?.replace(Ks9, rhA);
    let Z = B.indexOf(E20);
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
  var GgA = {
    name: "getUserAgentMiddleware",
    step: "build",
    priority: "low",
    tags: ["SET_USER_AGENT", "USER_AGENT"],
    override: true
  };
  var zs9 = iR(A => ({
    applyToStack: iR(B => {
      B.add(ZgA(A), GgA);
    }, "applyToStack")
  }), "getUserAgentPlugin");
}