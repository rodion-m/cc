(NO8, qI2) => {
  var {
    defineProperty: ZL1,
    getOwnPropertyDescriptor: xR4,
    getOwnPropertyNames: vR4
  } = Object;
  var bR4 = Object.prototype.hasOwnProperty;
  var vT = (A, B) => ZL1(A, "name", {
    value: B,
    configurable: true
  });
  var fR4 = (A, B) => {
    for (var Q in B) {
      ZL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var hR4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of vR4(B)) {
        if (!bR4.call(A, G) && G !== Q) {
          ZL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = xR4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var gR4 = A => hR4(ZL1({}, "__esModule", {
    value: true
  }), A);
  var HI2 = {};
  fR4(HI2, {
    DEFAULT_UA_APP_ID: () => zI2,
    getUserAgentMiddlewareOptions: () => wI2,
    getUserAgentPlugin: () => nR4,
    resolveUserAgentConfig: () => CI2,
    userAgentMiddleware: () => $I2
  });
  qI2.exports = gR4(HI2);
  var uR4 = zB();
  var zI2 = undefined;
  function DI2(A) {
    if (A === undefined) {
      return true;
    }
    return typeof A === "string" && A.length <= 50;
  }
  vT(DI2, "isValidUserAgentAppId");
  function CI2(A) {
    let B = uR4.normalizeProvider(A.userAgentAppId ?? zI2);
    let {
      customUserAgent: Q
    } = A;
    return Object.assign(A, {
      customUserAgent: typeof Q === "string" ? [[Q]] : Q,
      userAgentAppId: vT(async () => {
        let Z = await B();
        if (!DI2(Z)) {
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
  vT(CI2, "resolveUserAgentConfig");
  var mR4 = Kr();
  var dR4 = pK();
  var qL = kW();
  var cR4 = /\d{12}\.ddb/;
  async function UI2(A, B, Q) {
    if (Q.request?.headers?.["smithy-protocol"] === "rpc-v2-cbor") {
      qL.setFeature(A, "PROTOCOL_RPC_V2_CBOR", "M");
    }
    if (typeof B.retryStrategy === "function") {
      let Y = await B.retryStrategy();
      if (typeof Y.acquireInitialRetryToken === "function") {
        if (Y.constructor?.name?.includes("Adaptive")) {
          qL.setFeature(A, "RETRY_MODE_ADAPTIVE", "F");
        } else {
          qL.setFeature(A, "RETRY_MODE_STANDARD", "E");
        }
      } else {
        qL.setFeature(A, "RETRY_MODE_LEGACY", "D");
      }
    }
    if (typeof B.accountIdEndpointMode === "function") {
      let Y = A.endpointV2;
      if (String(Y?.url?.hostname).match(cR4)) {
        qL.setFeature(A, "ACCOUNT_ID_ENDPOINT", "O");
      }
      switch (await B.accountIdEndpointMode?.()) {
        case "disabled":
          qL.setFeature(A, "ACCOUNT_ID_MODE_DISABLED", "Q");
          break;
        case "preferred":
          qL.setFeature(A, "ACCOUNT_ID_MODE_PREFERRED", "P");
          break;
        case "required":
          qL.setFeature(A, "ACCOUNT_ID_MODE_REQUIRED", "R");
          break;
      }
    }
    let G = A.__smithy_context?.selectedHttpAuthScheme?.identity;
    if (G?.$source) {
      let Y = G;
      if (Y.accountId) {
        qL.setFeature(A, "RESOLVED_ACCOUNT_ID", "T");
      }
      for (let [I, W] of Object.entries(Y.$source ?? {})) {
        qL.setFeature(A, I, W);
      }
    }
  }
  vT(UI2, "checkFeatures");
  var FI2 = "user-agent";
  var x70 = "x-amz-user-agent";
  var VI2 = " ";
  var v70 = "/";
  var lR4 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w]/g;
  var pR4 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w\#]/g;
  var KI2 = "-";
  var iR4 = 1024;
  function EI2(A) {
    let B = "";
    for (let Q in A) {
      let Z = A[Q];
      if (B.length + Z.length + 1 <= iR4) {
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
  vT(EI2, "encodeFeatures");
  var $I2 = vT(A => (B, Q) => async Z => {
    let {
      request: G
    } = Z;
    if (!dR4.HttpRequest.isInstance(G)) {
      return B(Z);
    }
    let {
      headers: Y
    } = G;
    let I = Q?.userAgent?.map(QL1) || [];
    let W = (await A.defaultUserAgentProvider()).map(QL1);
    await UI2(Q, A, Z);
    let J = Q;
    W.push(`m/${EI2(Object.assign({}, Q.__smithy_context?.features, J.__aws_sdk_context?.features))}`);
    let X = A?.customUserAgent?.map(QL1) || [];
    let F = await A.userAgentAppId();
    if (F) {
      W.push(QL1([`app/${F}`]));
    }
    let V = mR4.getUserAgentPrefix();
    let K = (V ? [V] : []).concat([...W, ...I, ...X]).join(VI2);
    let H = [...W.filter(z => z.startsWith("aws-sdk-")), ...X].join(VI2);
    if (A.runtime !== "browser") {
      if (H) {
        Y[x70] = Y[x70] ? `${Y[FI2]} ${H}` : H;
      }
      Y[FI2] = K;
    } else {
      Y[x70] = K;
    }
    return B({
      ...Z,
      request: G
    });
  }, "userAgentMiddleware");
  var QL1 = vT(A => {
    let B = A[0].split(v70).map(I => I.replace(lR4, KI2)).join(v70);
    let Q = A[1]?.replace(pR4, KI2);
    let Z = B.indexOf(v70);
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
  var wI2 = {
    name: "getUserAgentMiddleware",
    step: "build",
    priority: "low",
    tags: ["SET_USER_AGENT", "USER_AGENT"],
    override: true
  };
  var nR4 = vT(A => ({
    applyToStack: vT(B => {
      B.add($I2(A), wI2);
    }, "applyToStack")
  }), "getUserAgentPlugin");
}