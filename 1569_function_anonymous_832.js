(bV8, A$A) => {
  var {
    defineProperty: NC1,
    getOwnPropertyDescriptor: lC9,
    getOwnPropertyNames: pC9
  } = Object;
  var iC9 = Object.prototype.hasOwnProperty;
  var oG = (A, B) => NC1(A, "name", {
    value: B,
    configurable: true
  });
  var nC9 = (A, B) => {
    for (var Q in B) {
      NC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var aC9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of pC9(B)) {
        if (!iC9.call(A, G) && G !== Q) {
          NC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = lC9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var sC9 = A => aC9(NC1({}, "__esModule", {
    value: true
  }), A);
  var sEA = {};
  nC9(sEA, {
    AWSSDKSigV4Signer: () => eC9,
    AwsSdkSigV4ASigner: () => BU9,
    AwsSdkSigV4Signer: () => st1,
    NODE_AUTH_SCHEME_PREFERENCE_OPTIONS: () => QU9,
    NODE_SIGV4A_CONFIG_OPTIONS: () => YU9,
    getBearerTokenEnvKey: () => rEA,
    resolveAWSSDKSigV4Config: () => WU9,
    resolveAwsSdkSigV4AConfig: () => GU9,
    resolveAwsSdkSigV4Config: () => oEA,
    validateSigningProperties: () => at1
  });
  A$A.exports = sC9(sEA);
  var rC9 = jK();
  var oC9 = jK();
  var dEA = oG(A => oC9.HttpResponse.isInstance(A) ? A.headers?.date ?? A.headers?.Date : undefined, "getDateHeader");
  var nt1 = oG(A => new Date(Date.now() + A), "getSkewCorrectedDate");
  var tC9 = oG((A, B) => Math.abs(nt1(B).getTime() - A) >= 300000, "isClockSkewed");
  var cEA = oG((A, B) => {
    let Q = Date.parse(A);
    if (tC9(Q, B)) {
      return Q - Date.now();
    }
    return B;
  }, "getUpdatedSystemClockOffset");
  var T91 = oG((A, B) => {
    if (!B) {
      throw new Error(`Property \`${A}\` is not resolved for AWS SDK SigV4Auth`);
    }
    return B;
  }, "throwSigningPropertyError");
  var at1 = oG(async A => {
    let B = T91("context", A.context);
    let Q = T91("config", A.config);
    let Z = B.endpointV2?.properties?.authSchemes?.[0];
    let Y = await T91("signer", Q.signer)(Z);
    let I = A?.signingRegion;
    let W = A?.signingRegionSet;
    let J = A?.signingName;
    return {
      config: Q,
      signer: Y,
      signingRegion: I,
      signingRegionSet: W,
      signingName: J
    };
  }, "validateSigningProperties");
  var st1 = class {
    static {
      oG(this, "AwsSdkSigV4Signer");
    }
    async sign(A, B, Q) {
      if (!rC9.HttpRequest.isInstance(A)) {
        throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
      }
      let Z = await at1(Q);
      let {
        config: G,
        signer: Y
      } = Z;
      let {
        signingRegion: I,
        signingName: W
      } = Z;
      let J = Q.context;
      if (J?.authSchemes?.length ?? 0 > 1) {
        let [F, V] = J.authSchemes;
        if (F?.name === "sigv4a" && V?.name === "sigv4") {
          I = V?.signingRegion ?? I;
          W = V?.signingName ?? W;
        }
      }
      return await Y.sign(A, {
        signingDate: nt1(G.systemClockOffset),
        signingRegion: I,
        signingService: W
      });
    }
    errorHandler(A) {
      return B => {
        let Q = B.ServerTime ?? dEA(B.$response);
        if (Q) {
          let Z = T91("config", A.config);
          let G = Z.systemClockOffset;
          Z.systemClockOffset = cEA(Q, Z.systemClockOffset);
          if (Z.systemClockOffset !== G && B.$metadata) {
            B.$metadata.clockSkewCorrected = true;
          }
        }
        throw B;
      };
    }
    successHandler(A, B) {
      let Q = dEA(A);
      if (Q) {
        let Z = T91("config", B.config);
        Z.systemClockOffset = cEA(Q, Z.systemClockOffset);
      }
    }
  };
  var eC9 = st1;
  var AU9 = jK();
  var BU9 = class extends st1 {
    static {
      oG(this, "AwsSdkSigV4ASigner");
    }
    async sign(A, B, Q) {
      if (!AU9.HttpRequest.isInstance(A)) {
        throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
      }
      let {
        config: Z,
        signer: G,
        signingRegion: Y,
        signingRegionSet: I,
        signingName: W
      } = await at1(Q);
      let X = ((await Z.sigv4aSigningRegionSet?.()) ?? I ?? [Y]).join(",");
      return await G.sign(A, {
        signingDate: nt1(Z.systemClockOffset),
        signingRegion: X,
        signingService: W
      });
    }
  };
  var lEA = oG(A => typeof A === "string" && A.length > 0 ? A.split(",").map(B => B.trim()) : [], "getArrayForCommaSeparatedString");
  var rEA = oG(A => `AWS_BEARER_TOKEN_${A.replace(/[\s-]/g, "_").toUpperCase()}`, "getBearerTokenEnvKey");
  var pEA = "AWS_AUTH_SCHEME_PREFERENCE";
  var iEA = "auth_scheme_preference";
  var QU9 = {
    environmentVariableSelector: oG((A, B) => {
      if (B?.signingName) {
        if (rEA(B.signingName) in A) {
          return ["httpBearerAuth"];
        }
      }
      if (!(pEA in A)) {
        return;
      }
      return lEA(A[pEA]);
    }, "environmentVariableSelector"),
    configFileSelector: oG(A => {
      if (!(iEA in A)) {
        return;
      }
      return lEA(A[iEA]);
    }, "configFileSelector"),
    default: []
  };
  var ZU9 = zB();
  var nEA = nB();
  var GU9 = oG(A => {
    A.sigv4aSigningRegionSet = ZU9.normalizeProvider(A.sigv4aSigningRegionSet);
    return A;
  }, "resolveAwsSdkSigV4AConfig");
  var YU9 = {
    environmentVariableSelector(A) {
      if (A.AWS_SIGV4A_SIGNING_REGION_SET) {
        return A.AWS_SIGV4A_SIGNING_REGION_SET.split(",").map(B => B.trim());
      }
      throw new nEA.ProviderError("AWS_SIGV4A_SIGNING_REGION_SET not set in env.", {
        tryNextLink: true
      });
    },
    configFileSelector(A) {
      if (A.sigv4a_signing_region_set) {
        return (A.sigv4a_signing_region_set ?? "").split(",").map(B => B.trim());
      }
      throw new nEA.ProviderError("sigv4a_signing_region_set not set in profile.", {
        tryNextLink: true
      });
    },
    default: undefined
  };
  var IU9 = k$();
  var Sh = zB();
  var aEA = mEA();
  var oEA = oG(A => {
    let B = A.credentials;
    let Q = !!A.credentials;
    let Z = undefined;
    Object.defineProperty(A, "credentials", {
      set(X) {
        if (X && X !== B && X !== Z) {
          Q = true;
        }
        B = X;
        let F = tEA(A, {
          credentials: B,
          credentialDefaultProvider: A.credentialDefaultProvider
        });
        let V = eEA(A, F);
        if (Q && !V.attributed) {
          Z = oG(async K => V(K).then(H => IU9.setCredentialFeature(H, "CREDENTIALS_CODE", "e")), "resolvedCredentials");
          Z.memoized = V.memoized;
          Z.configBound = V.configBound;
          Z.attributed = true;
        } else {
          Z = V;
        }
      },
      get() {
        return Z;
      },
      enumerable: true,
      configurable: true
    });
    A.credentials = B;
    let {
      signingEscapePath: G = true,
      systemClockOffset: Y = A.systemClockOffset || 0,
      sha256: I
    } = A;
    let W;
    if (A.signer) {
      W = Sh.normalizeProvider(A.signer);
    } else if (A.regionInfoProvider) {
      W = oG(() => Sh.normalizeProvider(A.region)().then(async X => [(await A.regionInfoProvider(X, {
        useFipsEndpoint: await A.useFipsEndpoint(),
        useDualstackEndpoint: await A.useDualstackEndpoint()
      })) || {}, X]).then(([X, F]) => {
        let {
          signingRegion: V,
          signingService: K
        } = X;
        A.signingRegion = A.signingRegion || V || F;
        A.signingName = A.signingName || K || A.serviceId;
        let H = {
          ...A,
          credentials: A.credentials,
          region: A.signingRegion,
          service: A.signingName,
          sha256: I,
          uriEscapePath: G
        };
        return new (A.signerConstructor || aEA.SignatureV4)(H);
      }), "signer");
    } else {
      W = oG(async X => {
        X = Object.assign({}, {
          name: "sigv4",
          signingName: A.signingName || A.defaultSigningName,
          signingRegion: await Sh.normalizeProvider(A.region)(),
          properties: {}
        }, X);
        let {
          signingRegion: F,
          signingName: V
        } = X;
        A.signingRegion = A.signingRegion || F;
        A.signingName = A.signingName || V || A.serviceId;
        let K = {
          ...A,
          credentials: A.credentials,
          region: A.signingRegion,
          service: A.signingName,
          sha256: I,
          uriEscapePath: G
        };
        return new (A.signerConstructor || aEA.SignatureV4)(K);
      }, "signer");
    }
    return Object.assign(A, {
      systemClockOffset: Y,
      signingEscapePath: G,
      signer: W
    });
  }, "resolveAwsSdkSigV4Config");
  var WU9 = oEA;
  function tEA(A, {
    credentials: B,
    credentialDefaultProvider: Q
  }) {
    let Z;
    if (B) {
      if (!B?.memoized) {
        Z = Sh.memoizeIdentityProvider(B, Sh.isIdentityExpired, Sh.doesIdentityRequireRefresh);
      } else {
        Z = B;
      }
    } else if (Q) {
      Z = Sh.normalizeProvider(Q(Object.assign({}, A, {
        parentClientConfig: A
      })));
    } else {
      Z = oG(async () => {
        throw new Error("@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.");
      }, "credentialsProvider");
    }
    Z.memoized = true;
    return Z;
  }
  oG(tEA, "normalizeCredentialProvider");
  function eEA(A, B) {
    if (B.configBound) {
      return B;
    }
    let Q = oG(async Z => B({
      ...Z,
      callerClientConfig: A
    }), "fn");
    Q.memoized = B.memoized;
    Q.configBound = true;
    return Q;
  }
  oG(eEA, "bindCallerConfig");
}