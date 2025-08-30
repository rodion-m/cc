(iM8, yY2) => {
  var {
    defineProperty: oN1,
    getOwnPropertyDescriptor: dM4,
    getOwnPropertyNames: cM4
  } = Object;
  var lM4 = Object.prototype.hasOwnProperty;
  var WY = (A, B) => oN1(A, "name", {
    value: B,
    configurable: true
  });
  var pM4 = (A, B) => {
    for (var Q in B) {
      oN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var iM4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of cM4(B)) {
        if (!lM4.call(A, G) && G !== Q) {
          oN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = dM4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var nM4 = A => iM4(oN1({}, "__esModule", {
    value: true
  }), A);
  var RY2 = {};
  pM4(RY2, {
    AWSSDKSigV4Signer: () => oM4,
    AwsSdkSigV4ASigner: () => eM4,
    AwsSdkSigV4Signer: () => H70,
    NODE_AUTH_SCHEME_PREFERENCE_OPTIONS: () => AO4,
    NODE_SIGV4A_CONFIG_OPTIONS: () => ZO4,
    getBearerTokenEnvKey: () => TY2,
    resolveAWSSDKSigV4Config: () => YO4,
    resolveAwsSdkSigV4AConfig: () => QO4,
    resolveAwsSdkSigV4Config: () => PY2,
    validateSigningProperties: () => K70
  });
  yY2.exports = nM4(RY2);
  var aM4 = pK();
  var sM4 = pK();
  var $Y2 = WY(A => sM4.HttpResponse.isInstance(A) ? A.headers?.date ?? A.headers?.Date : undefined, "getDateHeader");
  var V70 = WY(A => new Date(Date.now() + A), "getSkewCorrectedDate");
  var rM4 = WY((A, B) => Math.abs(V70(B).getTime() - A) >= 300000, "isClockSkewed");
  var wY2 = WY((A, B) => {
    let Q = Date.parse(A);
    if (rM4(Q, B)) {
      return Q - Date.now();
    }
    return B;
  }, "getUpdatedSystemClockOffset");
  var O51 = WY((A, B) => {
    if (!B) {
      throw new Error(`Property \`${A}\` is not resolved for AWS SDK SigV4Auth`);
    }
    return B;
  }, "throwSigningPropertyError");
  var K70 = WY(async A => {
    let B = O51("context", A.context);
    let Q = O51("config", A.config);
    let Z = B.endpointV2?.properties?.authSchemes?.[0];
    let Y = await O51("signer", Q.signer)(Z);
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
  var H70 = class {
    static {
      WY(this, "AwsSdkSigV4Signer");
    }
    async sign(A, B, Q) {
      if (!aM4.HttpRequest.isInstance(A)) {
        throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
      }
      let Z = await K70(Q);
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
        signingDate: V70(G.systemClockOffset),
        signingRegion: I,
        signingService: W
      });
    }
    errorHandler(A) {
      return B => {
        let Q = B.ServerTime ?? $Y2(B.$response);
        if (Q) {
          let Z = O51("config", A.config);
          let G = Z.systemClockOffset;
          Z.systemClockOffset = wY2(Q, Z.systemClockOffset);
          if (Z.systemClockOffset !== G && B.$metadata) {
            B.$metadata.clockSkewCorrected = true;
          }
        }
        throw B;
      };
    }
    successHandler(A, B) {
      let Q = $Y2(A);
      if (Q) {
        let Z = O51("config", B.config);
        Z.systemClockOffset = wY2(Q, Z.systemClockOffset);
      }
    }
  };
  var oM4 = H70;
  var tM4 = pK();
  var eM4 = class extends H70 {
    static {
      WY(this, "AwsSdkSigV4ASigner");
    }
    async sign(A, B, Q) {
      if (!tM4.HttpRequest.isInstance(A)) {
        throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
      }
      let {
        config: Z,
        signer: G,
        signingRegion: Y,
        signingRegionSet: I,
        signingName: W
      } = await K70(Q);
      let X = ((await Z.sigv4aSigningRegionSet?.()) ?? I ?? [Y]).join(",");
      return await G.sign(A, {
        signingDate: V70(Z.systemClockOffset),
        signingRegion: X,
        signingService: W
      });
    }
  };
  var qY2 = WY(A => typeof A === "string" && A.length > 0 ? A.split(",").map(B => B.trim()) : [], "getArrayForCommaSeparatedString");
  var TY2 = WY(A => `AWS_BEARER_TOKEN_${A.replace(/[\s-]/g, "_").toUpperCase()}`, "getBearerTokenEnvKey");
  var NY2 = "AWS_AUTH_SCHEME_PREFERENCE";
  var LY2 = "auth_scheme_preference";
  var AO4 = {
    environmentVariableSelector: WY((A, B) => {
      if (B?.signingName) {
        if (TY2(B.signingName) in A) {
          return ["httpBearerAuth"];
        }
      }
      if (!(NY2 in A)) {
        return;
      }
      return qY2(A[NY2]);
    }, "environmentVariableSelector"),
    configFileSelector: WY(A => {
      if (!(LY2 in A)) {
        return;
      }
      return qY2(A[LY2]);
    }, "configFileSelector"),
    default: []
  };
  var BO4 = zB();
  var MY2 = nB();
  var QO4 = WY(A => {
    A.sigv4aSigningRegionSet = BO4.normalizeProvider(A.sigv4aSigningRegionSet);
    return A;
  }, "resolveAwsSdkSigV4AConfig");
  var ZO4 = {
    environmentVariableSelector(A) {
      if (A.AWS_SIGV4A_SIGNING_REGION_SET) {
        return A.AWS_SIGV4A_SIGNING_REGION_SET.split(",").map(B => B.trim());
      }
      throw new MY2.ProviderError("AWS_SIGV4A_SIGNING_REGION_SET not set in env.", {
        tryNextLink: true
      });
    },
    configFileSelector(A) {
      if (A.sigv4a_signing_region_set) {
        return (A.sigv4a_signing_region_set ?? "").split(",").map(B => B.trim());
      }
      throw new MY2.ProviderError("sigv4a_signing_region_set not set in profile.", {
        tryNextLink: true
      });
    },
    default: undefined
  };
  var GO4 = Aw();
  var vg = zB();
  var OY2 = EY2();
  var PY2 = WY(A => {
    let B = A.credentials;
    let Q = !!A.credentials;
    let Z = undefined;
    Object.defineProperty(A, "credentials", {
      set(X) {
        if (X && X !== B && X !== Z) {
          Q = true;
        }
        B = X;
        let F = SY2(A, {
          credentials: B,
          credentialDefaultProvider: A.credentialDefaultProvider
        });
        let V = jY2(A, F);
        if (Q && !V.attributed) {
          Z = WY(async K => V(K).then(H => GO4.setCredentialFeature(H, "CREDENTIALS_CODE", "e")), "resolvedCredentials");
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
      W = vg.normalizeProvider(A.signer);
    } else if (A.regionInfoProvider) {
      W = WY(() => vg.normalizeProvider(A.region)().then(async X => [(await A.regionInfoProvider(X, {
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
        return new (A.signerConstructor || OY2.SignatureV4)(H);
      }), "signer");
    } else {
      W = WY(async X => {
        X = Object.assign({}, {
          name: "sigv4",
          signingName: A.signingName || A.defaultSigningName,
          signingRegion: await vg.normalizeProvider(A.region)(),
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
        return new (A.signerConstructor || OY2.SignatureV4)(K);
      }, "signer");
    }
    return Object.assign(A, {
      systemClockOffset: Y,
      signingEscapePath: G,
      signer: W
    });
  }, "resolveAwsSdkSigV4Config");
  var YO4 = PY2;
  function SY2(A, {
    credentials: B,
    credentialDefaultProvider: Q
  }) {
    let Z;
    if (B) {
      if (!B?.memoized) {
        Z = vg.memoizeIdentityProvider(B, vg.isIdentityExpired, vg.doesIdentityRequireRefresh);
      } else {
        Z = B;
      }
    } else if (Q) {
      Z = vg.normalizeProvider(Q(Object.assign({}, A, {
        parentClientConfig: A
      })));
    } else {
      Z = WY(async () => {
        throw new Error("@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.");
      }, "credentialsProvider");
    }
    Z.memoized = true;
    return Z;
  }
  WY(SY2, "normalizeCredentialProvider");
  function jY2(A, B) {
    if (B.configBound) {
      return B;
    }
    let Q = WY(async Z => B({
      ...Z,
      callerClientConfig: A
    }), "fn");
    Q.memoized = B.memoized;
    Q.configBound = true;
    return Q;
  }
  WY(jY2, "bindCallerConfig");
}