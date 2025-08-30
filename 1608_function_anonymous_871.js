(aK8, HNA) => {
  var {
    defineProperty: rC1,
    getOwnPropertyDescriptor: KL9,
    getOwnPropertyNames: HL9
  } = Object;
  var zL9 = Object.prototype.hasOwnProperty;
  var EC = (A, B) => rC1(A, "name", {
    value: B,
    configurable: true
  });
  var DL9 = (A, B) => {
    for (var Q in B) {
      rC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var CL9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of HL9(B)) {
        if (!zL9.call(A, G) && G !== Q) {
          rC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = KL9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var UL9 = A => CL9(rC1({}, "__esModule", {
    value: true
  }), A);
  var JNA = {};
  DL9(JNA, {
    endpointMiddleware: () => VNA,
    endpointMiddlewareOptions: () => KNA,
    getEndpointFromInstructions: () => XNA,
    getEndpointPlugin: () => PL9,
    resolveEndpointConfig: () => jL9,
    resolveEndpointRequiredConfig: () => yL9,
    resolveParams: () => FNA,
    toEndpointV1: () => _e1
  });
  HNA.exports = UL9(JNA);
  var EL9 = EC(async A => {
    let B = A?.Bucket || "";
    if (typeof A.Bucket === "string") {
      A.Bucket = B.replace(/#/g, encodeURIComponent("#")).replace(/\?/g, encodeURIComponent("?"));
    }
    if (LL9(B)) {
      if (A.ForcePathStyle === true) {
        throw new Error("Path-style addressing cannot be used with ARN buckets");
      }
    } else if (!NL9(B) || B.indexOf(".") !== -1 && !String(A.Endpoint).startsWith("http:") || B.toLowerCase() !== B || B.length < 3) {
      A.ForcePathStyle = true;
    }
    if (A.DisableMultiRegionAccessPoints) {
      A.disableMultiRegionAccessPoints = true;
      A.DisableMRAP = true;
    }
    return A;
  }, "resolveParamsForS3");
  var $L9 = /^[a-z0-9][a-z0-9\.\-]{1,61}[a-z0-9]$/;
  var wL9 = /(\d+\.){3}\d+/;
  var qL9 = /\.\./;
  var NL9 = EC(A => $L9.test(A) && !wL9.test(A) && !qL9.test(A), "isDnsCompatibleBucketName");
  var LL9 = EC(A => {
    let [B, Q, Z,,, G] = A.split(":");
    let Y = B === "arn" && A.split(":").length >= 6;
    let I = Boolean(Y && Q && Z && G);
    if (Y && !I) {
      throw new Error(`Invalid ARN: ${A} was an invalid ARN.`);
    }
    return I;
  }, "isArnBucketName");
  var ML9 = EC((A, B, Q) => {
    let Z = EC(async () => {
      let G = Q[A] ?? Q[B];
      if (typeof G === "function") {
        return G();
      }
      return G;
    }, "configProvider");
    if (A === "credentialScope" || B === "CredentialScope") {
      return async () => {
        let G = typeof Q.credentials === "function" ? await Q.credentials() : Q.credentials;
        return G?.credentialScope ?? G?.CredentialScope;
      };
    }
    if (A === "accountId" || B === "AccountId") {
      return async () => {
        let G = typeof Q.credentials === "function" ? await Q.credentials() : Q.credentials;
        return G?.accountId ?? G?.AccountId;
      };
    }
    if (A === "endpoint" || B === "endpoint") {
      return async () => {
        let G = await Z();
        if (G && typeof G === "object") {
          if ("url" in G) {
            return G.url.href;
          }
          if ("hostname" in G) {
            let {
              protocol: Y,
              hostname: I,
              port: W,
              path: J
            } = G;
            return `${Y}//${I}${W ? ":" + W : ""}${J}`;
          }
        }
        return G;
      };
    }
    return Z;
  }, "createConfigValueProvider");
  var OL9 = ke1();
  var WNA = wG();
  var _e1 = EC(A => {
    if (typeof A === "object") {
      if ("url" in A) {
        return WNA.parseUrl(A.url);
      }
      return A;
    }
    return WNA.parseUrl(A);
  }, "toEndpointV1");
  var XNA = EC(async (A, B, Q, Z) => {
    if (!Q.endpoint) {
      let I;
      if (Q.serviceConfiguredEndpoint) {
        I = await Q.serviceConfiguredEndpoint();
      } else {
        I = await OL9.getEndpointFromConfig(Q.serviceId);
      }
      if (I) {
        Q.endpoint = () => Promise.resolve(_e1(I));
      }
    }
    let G = await FNA(A, B, Q);
    if (typeof Q.endpointProvider !== "function") {
      throw new Error("config.endpointProvider is not set.");
    }
    return Q.endpointProvider(G, Z);
  }, "getEndpointFromInstructions");
  var FNA = EC(async (A, B, Q) => {
    let Z = {};
    let G = B?.getEndpointParameterInstructions?.() || {};
    for (let [Y, I] of Object.entries(G)) {
      switch (I.type) {
        case "staticContextParams":
          Z[Y] = I.value;
          break;
        case "contextParams":
          Z[Y] = A[I.name];
          break;
        case "clientContextParams":
        case "builtInParams":
          Z[Y] = await ML9(I.name, Y, Q)();
          break;
        case "operationContextParams":
          Z[Y] = I.get(A);
          break;
        default:
          throw new Error("Unrecognized endpoint parameter instruction: " + JSON.stringify(I));
      }
    }
    if (Object.keys(G).length === 0) {
      Object.assign(Z, Q);
    }
    if (String(Q.serviceId).toLowerCase() === "s3") {
      await EL9(Z);
    }
    return Z;
  }, "resolveParams");
  var RL9 = zB();
  var sC1 = D8();
  var VNA = EC(({
    config: A,
    instructions: B
  }) => {
    return (Q, Z) => async G => {
      if (A.endpoint) {
        RL9.setFeature(Z, "ENDPOINT_OVERRIDE", "N");
      }
      let Y = await XNA(G.input, {
        getEndpointParameterInstructions() {
          return B;
        }
      }, {
        ...A
      }, Z);
      Z.endpointV2 = Y;
      Z.authSchemes = Y.properties?.authSchemes;
      let I = Z.authSchemes?.[0];
      if (I) {
        Z.signing_region = I.signingRegion;
        Z.signing_service = I.signingName;
        let J = sC1.getSmithyContext(Z)?.selectedHttpAuthScheme?.httpAuthOption;
        if (J) {
          J.signingProperties = Object.assign(J.signingProperties || {}, {
            signing_region: I.signingRegion,
            signingRegion: I.signingRegion,
            signing_service: I.signingName,
            signingName: I.signingName,
            signingRegionSet: I.signingRegionSet
          }, I.properties);
        }
      }
      return Q({
        ...G
      });
    };
  }, "endpointMiddleware");
  var TL9 = S7();
  var KNA = {
    step: "serialize",
    tags: ["ENDPOINT_PARAMETERS", "ENDPOINT_V2", "ENDPOINT"],
    name: "endpointV2Middleware",
    override: true,
    relation: "before",
    toMiddleware: TL9.serializerMiddlewareOption.name
  };
  var PL9 = EC((A, B) => ({
    applyToStack: Q => {
      Q.addRelativeTo(VNA({
        config: A,
        instructions: B
      }), KNA);
    }
  }), "getEndpointPlugin");
  var SL9 = ke1();
  var jL9 = EC(A => {
    let B = A.tls ?? true;
    let {
      endpoint: Q,
      useDualstackEndpoint: Z,
      useFipsEndpoint: G
    } = A;
    let Y = Q != null ? async () => _e1(await sC1.normalizeProvider(Q)()) : undefined;
    let W = Object.assign(A, {
      endpoint: Y,
      tls: B,
      isCustomEndpoint: !!Q,
      useDualstackEndpoint: sC1.normalizeProvider(Z ?? false),
      useFipsEndpoint: sC1.normalizeProvider(G ?? false)
    });
    let J = undefined;
    W.serviceConfiguredEndpoint = async () => {
      if (A.serviceId && !J) {
        J = SL9.getEndpointFromConfig(A.serviceId);
      }
      return J;
    };
    return W;
  }, "resolveEndpointConfig");
  var yL9 = EC(A => {
    let {
      endpoint: B
    } = A;
    if (B === undefined) {
      A.endpoint = async () => {
        throw new Error("@smithy/middleware-endpoint: (default endpointRuleSet) endpoint is not set - you must configure an endpoint.");
      };
    }
    return A;
  }, "resolveEndpointRequiredConfig");
}