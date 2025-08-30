(SN8, lB2) => {
  var {
    defineProperty: iq1,
    getOwnPropertyDescriptor: VV4,
    getOwnPropertyNames: KV4
  } = Object;
  var HV4 = Object.prototype.hasOwnProperty;
  var YY = (A, B) => iq1(A, "name", {
    value: B,
    configurable: true
  });
  var zV4 = (A, B) => {
    for (var Q in B) {
      iq1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var DV4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of KV4(B)) {
        if (!HV4.call(A, G) && G !== Q) {
          iq1(A, G, {
            get: () => B[G],
            enumerable: !(Z = VV4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var CV4 = A => DV4(iq1({}, "__esModule", {
    value: true
  }), A);
  var gB2 = {};
  zV4(gB2, {
    AWSSDKSigV4Signer: () => wV4,
    AwsSdkSigV4ASigner: () => NV4,
    AwsSdkSigV4Signer: () => z60,
    NODE_AUTH_SCHEME_PREFERENCE_OPTIONS: () => LV4,
    NODE_SIGV4A_CONFIG_OPTIONS: () => RV4,
    getBearerTokenEnvKey: () => uB2,
    resolveAWSSDKSigV4Config: () => PV4,
    resolveAwsSdkSigV4AConfig: () => OV4,
    resolveAwsSdkSigV4Config: () => mB2,
    validateSigningProperties: () => H60
  });
  lB2.exports = CV4(gB2);
  var UV4 = BV();
  var EV4 = BV();
  var kB2 = YY(A => EV4.HttpResponse.isInstance(A) ? A.headers?.date ?? A.headers?.Date : undefined, "getDateHeader");
  var K60 = YY(A => new Date(Date.now() + A), "getSkewCorrectedDate");
  var $V4 = YY((A, B) => Math.abs(K60(B).getTime() - A) >= 300000, "isClockSkewed");
  var _B2 = YY((A, B) => {
    let Q = Date.parse(A);
    if ($V4(Q, B)) {
      return Q - Date.now();
    }
    return B;
  }, "getUpdatedSystemClockOffset");
  var Q51 = YY((A, B) => {
    if (!B) {
      throw new Error(`Property \`${A}\` is not resolved for AWS SDK SigV4Auth`);
    }
    return B;
  }, "throwSigningPropertyError");
  var H60 = YY(async A => {
    let B = Q51("context", A.context);
    let Q = Q51("config", A.config);
    let Z = B.endpointV2?.properties?.authSchemes?.[0];
    let Y = await Q51("signer", Q.signer)(Z);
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
  var z60 = class {
    static {
      YY(this, "AwsSdkSigV4Signer");
    }
    async sign(A, B, Q) {
      if (!UV4.HttpRequest.isInstance(A)) {
        throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
      }
      let Z = await H60(Q);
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
        signingDate: K60(G.systemClockOffset),
        signingRegion: I,
        signingService: W
      });
    }
    errorHandler(A) {
      return B => {
        let Q = B.ServerTime ?? kB2(B.$response);
        if (Q) {
          let Z = Q51("config", A.config);
          let G = Z.systemClockOffset;
          Z.systemClockOffset = _B2(Q, Z.systemClockOffset);
          if (Z.systemClockOffset !== G && B.$metadata) {
            B.$metadata.clockSkewCorrected = true;
          }
        }
        throw B;
      };
    }
    successHandler(A, B) {
      let Q = kB2(A);
      if (Q) {
        let Z = Q51("config", B.config);
        Z.systemClockOffset = _B2(Q, Z.systemClockOffset);
      }
    }
  };
  var wV4 = z60;
  var qV4 = BV();
  var NV4 = class extends z60 {
    static {
      YY(this, "AwsSdkSigV4ASigner");
    }
    async sign(A, B, Q) {
      if (!qV4.HttpRequest.isInstance(A)) {
        throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
      }
      let {
        config: Z,
        signer: G,
        signingRegion: Y,
        signingRegionSet: I,
        signingName: W
      } = await H60(Q);
      let X = ((await Z.sigv4aSigningRegionSet?.()) ?? I ?? [Y]).join(",");
      return await G.sign(A, {
        signingDate: K60(Z.systemClockOffset),
        signingRegion: X,
        signingService: W
      });
    }
  };
  var xB2 = YY(A => typeof A === "string" && A.length > 0 ? A.split(",").map(B => B.trim()) : [], "getArrayForCommaSeparatedString");
  var uB2 = YY(A => `AWS_BEARER_TOKEN_${A.replace(/[\s-]/g, "_").toUpperCase()}`, "getBearerTokenEnvKey");
  var vB2 = "AWS_AUTH_SCHEME_PREFERENCE";
  var bB2 = "auth_scheme_preference";
  var LV4 = {
    environmentVariableSelector: YY((A, B) => {
      if (B?.signingName) {
        if (uB2(B.signingName) in A) {
          return ["httpBearerAuth"];
        }
      }
      if (!(vB2 in A)) {
        return;
      }
      return xB2(A[vB2]);
    }, "environmentVariableSelector"),
    configFileSelector: YY(A => {
      if (!(bB2 in A)) {
        return;
      }
      return xB2(A[bB2]);
    }, "configFileSelector"),
    default: []
  };
  var MV4 = zB();
  var fB2 = nB();
  var OV4 = YY(A => {
    A.sigv4aSigningRegionSet = MV4.normalizeProvider(A.sigv4aSigningRegionSet);
    return A;
  }, "resolveAwsSdkSigV4AConfig");
  var RV4 = {
    environmentVariableSelector(A) {
      if (A.AWS_SIGV4A_SIGNING_REGION_SET) {
        return A.AWS_SIGV4A_SIGNING_REGION_SET.split(",").map(B => B.trim());
      }
      throw new fB2.ProviderError("AWS_SIGV4A_SIGNING_REGION_SET not set in env.", {
        tryNextLink: true
      });
    },
    configFileSelector(A) {
      if (A.sigv4a_signing_region_set) {
        return (A.sigv4a_signing_region_set ?? "").split(",").map(B => B.trim());
      }
      throw new fB2.ProviderError("sigv4a_signing_region_set not set in profile.", {
        tryNextLink: true
      });
    },
    default: undefined
  };
  var TV4 = pC();
  var Lg = zB();
  var hB2 = yB2();
  var mB2 = YY(A => {
    let B = A.credentials;
    let Q = !!A.credentials;
    let Z = undefined;
    Object.defineProperty(A, "credentials", {
      set(X) {
        if (X && X !== B && X !== Z) {
          Q = true;
        }
        B = X;
        let F = dB2(A, {
          credentials: B,
          credentialDefaultProvider: A.credentialDefaultProvider
        });
        let V = cB2(A, F);
        if (Q && !V.attributed) {
          Z = YY(async K => V(K).then(H => TV4.setCredentialFeature(H, "CREDENTIALS_CODE", "e")), "resolvedCredentials");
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
      W = Lg.normalizeProvider(A.signer);
    } else if (A.regionInfoProvider) {
      W = YY(() => Lg.normalizeProvider(A.region)().then(async X => [(await A.regionInfoProvider(X, {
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
        return new (A.signerConstructor || hB2.SignatureV4)(H);
      }), "signer");
    } else {
      W = YY(async X => {
        X = Object.assign({}, {
          name: "sigv4",
          signingName: A.signingName || A.defaultSigningName,
          signingRegion: await Lg.normalizeProvider(A.region)(),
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
        return new (A.signerConstructor || hB2.SignatureV4)(K);
      }, "signer");
    }
    return Object.assign(A, {
      systemClockOffset: Y,
      signingEscapePath: G,
      signer: W
    });
  }, "resolveAwsSdkSigV4Config");
  var PV4 = mB2;
  function dB2(A, {
    credentials: B,
    credentialDefaultProvider: Q
  }) {
    let Z;
    if (B) {
      if (!B?.memoized) {
        Z = Lg.memoizeIdentityProvider(B, Lg.isIdentityExpired, Lg.doesIdentityRequireRefresh);
      } else {
        Z = B;
      }
    } else if (Q) {
      Z = Lg.normalizeProvider(Q(Object.assign({}, A, {
        parentClientConfig: A
      })));
    } else {
      Z = YY(async () => {
        throw new Error("@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.");
      }, "credentialsProvider");
    }
    Z.memoized = true;
    return Z;
  }
  YY(dB2, "normalizeCredentialProvider");
  function cB2(A, B) {
    if (B.configBound) {
      return B;
    }
    let Q = YY(async Z => B({
      ...Z,
      callerClientConfig: A
    }), "fn");
    Q.memoized = B.memoized;
    Q.configBound = true;
    return Q;
  }
  YY(cB2, "bindCallerConfig");
}