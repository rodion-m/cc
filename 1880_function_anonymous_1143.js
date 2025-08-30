(YL8, xQ2) => {
  var {
    defineProperty: tq1,
    getOwnPropertyDescriptor: ZH4,
    getOwnPropertyNames: GH4
  } = Object;
  var YH4 = Object.prototype.hasOwnProperty;
  var DT = (A, B) => tq1(A, "name", {
    value: B,
    configurable: true
  });
  var IH4 = (A, B) => {
    for (var Q in B) {
      tq1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var WH4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of GH4(B)) {
        if (!YH4.call(A, G) && G !== Q) {
          tq1(A, G, {
            get: () => B[G],
            enumerable: !(Z = ZH4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var JH4 = A => WH4(tq1({}, "__esModule", {
    value: true
  }), A);
  var RQ2 = {};
  IH4(RQ2, {
    DEFAULT_UA_APP_ID: () => TQ2,
    getUserAgentMiddlewareOptions: () => _Q2,
    getUserAgentPlugin: () => CH4,
    resolveUserAgentConfig: () => SQ2,
    userAgentMiddleware: () => kQ2
  });
  xQ2.exports = JH4(RQ2);
  var XH4 = zB();
  var TQ2 = undefined;
  function PQ2(A) {
    if (A === undefined) {
      return true;
    }
    return typeof A === "string" && A.length <= 50;
  }
  DT(PQ2, "isValidUserAgentAppId");
  function SQ2(A) {
    let B = XH4.normalizeProvider(A.userAgentAppId ?? TQ2);
    let {
      customUserAgent: Q
    } = A;
    return Object.assign(A, {
      customUserAgent: typeof Q === "string" ? [[Q]] : Q,
      userAgentAppId: DT(async () => {
        let Z = await B();
        if (!PQ2(Z)) {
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
  DT(SQ2, "resolveUserAgentConfig");
  var FH4 = Ss();
  var VH4 = BV();
  var HL = SW();
  var KH4 = /\d{12}\.ddb/;
  async function jQ2(A, B, Q) {
    if (Q.request?.headers?.["smithy-protocol"] === "rpc-v2-cbor") {
      HL.setFeature(A, "PROTOCOL_RPC_V2_CBOR", "M");
    }
    if (typeof B.retryStrategy === "function") {
      let Y = await B.retryStrategy();
      if (typeof Y.acquireInitialRetryToken === "function") {
        if (Y.constructor?.name?.includes("Adaptive")) {
          HL.setFeature(A, "RETRY_MODE_ADAPTIVE", "F");
        } else {
          HL.setFeature(A, "RETRY_MODE_STANDARD", "E");
        }
      } else {
        HL.setFeature(A, "RETRY_MODE_LEGACY", "D");
      }
    }
    if (typeof B.accountIdEndpointMode === "function") {
      let Y = A.endpointV2;
      if (String(Y?.url?.hostname).match(KH4)) {
        HL.setFeature(A, "ACCOUNT_ID_ENDPOINT", "O");
      }
      switch (await B.accountIdEndpointMode?.()) {
        case "disabled":
          HL.setFeature(A, "ACCOUNT_ID_MODE_DISABLED", "Q");
          break;
        case "preferred":
          HL.setFeature(A, "ACCOUNT_ID_MODE_PREFERRED", "P");
          break;
        case "required":
          HL.setFeature(A, "ACCOUNT_ID_MODE_REQUIRED", "R");
          break;
      }
    }
    let G = A.__smithy_context?.selectedHttpAuthScheme?.identity;
    if (G?.$source) {
      let Y = G;
      if (Y.accountId) {
        HL.setFeature(A, "RESOLVED_ACCOUNT_ID", "T");
      }
      for (let [I, W] of Object.entries(Y.$source ?? {})) {
        HL.setFeature(A, I, W);
      }
    }
  }
  DT(jQ2, "checkFeatures");
  var LQ2 = "user-agent";
  var v60 = "x-amz-user-agent";
  var MQ2 = " ";
  var b60 = "/";
  var HH4 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w]/g;
  var zH4 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w\#]/g;
  var OQ2 = "-";
  var DH4 = 1024;
  function yQ2(A) {
    let B = "";
    for (let Q in A) {
      let Z = A[Q];
      if (B.length + Z.length + 1 <= DH4) {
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
  DT(yQ2, "encodeFeatures");
  var kQ2 = DT(A => (B, Q) => async Z => {
    let {
      request: G
    } = Z;
    if (!VH4.HttpRequest.isInstance(G)) {
      return B(Z);
    }
    let {
      headers: Y
    } = G;
    let I = Q?.userAgent?.map(oq1) || [];
    let W = (await A.defaultUserAgentProvider()).map(oq1);
    await jQ2(Q, A, Z);
    let J = Q;
    W.push(`m/${yQ2(Object.assign({}, Q.__smithy_context?.features, J.__aws_sdk_context?.features))}`);
    let X = A?.customUserAgent?.map(oq1) || [];
    let F = await A.userAgentAppId();
    if (F) {
      W.push(oq1([`app/${F}`]));
    }
    let V = FH4.getUserAgentPrefix();
    let K = (V ? [V] : []).concat([...W, ...I, ...X]).join(MQ2);
    let H = [...W.filter(z => z.startsWith("aws-sdk-")), ...X].join(MQ2);
    if (A.runtime !== "browser") {
      if (H) {
        Y[v60] = Y[v60] ? `${Y[LQ2]} ${H}` : H;
      }
      Y[LQ2] = K;
    } else {
      Y[v60] = K;
    }
    return B({
      ...Z,
      request: G
    });
  }, "userAgentMiddleware");
  var oq1 = DT(A => {
    let B = A[0].split(b60).map(I => I.replace(HH4, OQ2)).join(b60);
    let Q = A[1]?.replace(zH4, OQ2);
    let Z = B.indexOf(b60);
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
  var _Q2 = {
    name: "getUserAgentMiddleware",
    step: "build",
    priority: "low",
    tags: ["SET_USER_AGENT", "USER_AGENT"],
    override: true
  };
  var CH4 = DT(A => ({
    applyToStack: DT(B => {
      B.add(kQ2(A), _Q2);
    }, "applyToStack")
  }), "getUserAgentPlugin");
}