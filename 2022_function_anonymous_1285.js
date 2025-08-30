(vT8, AC2) => {
  var {
    defineProperty: WM1,
    getOwnPropertyDescriptor: Ng4,
    getOwnPropertyNames: Lg4
  } = Object;
  var Mg4 = Object.prototype.hasOwnProperty;
  var FY = (A, B) => WM1(A, "name", {
    value: B,
    configurable: true
  });
  var Og4 = (A, B) => {
    for (var Q in B) {
      WM1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Rg4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Lg4(B)) {
        if (!Mg4.call(A, G) && G !== Q) {
          WM1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Ng4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Tg4 = A => Rg4(WM1({}, "__esModule", {
    value: true
  }), A);
  var sD2 = {};
  Og4(sD2, {
    AWSSDKSigV4Signer: () => yg4,
    AwsSdkSigV4ASigner: () => _g4,
    AwsSdkSigV4Signer: () => uZ0,
    NODE_AUTH_SCHEME_PREFERENCE_OPTIONS: () => xg4,
    NODE_SIGV4A_CONFIG_OPTIONS: () => fg4,
    getBearerTokenEnvKey: () => rD2,
    resolveAWSSDKSigV4Config: () => gg4,
    resolveAwsSdkSigV4AConfig: () => bg4,
    resolveAwsSdkSigV4Config: () => oD2,
    validateSigningProperties: () => gZ0
  });
  AC2.exports = Tg4(sD2);
  var Pg4 = bz();
  var Sg4 = bz();
  var dD2 = FY(A => Sg4.HttpResponse.isInstance(A) ? A.headers?.date ?? A.headers?.Date : undefined, "getDateHeader");
  var hZ0 = FY(A => new Date(Date.now() + A), "getSkewCorrectedDate");
  var jg4 = FY((A, B) => Math.abs(hZ0(B).getTime() - A) >= 300000, "isClockSkewed");
  var cD2 = FY((A, B) => {
    let Q = Date.parse(A);
    if (jg4(Q, B)) {
      return Q - Date.now();
    }
    return B;
  }, "getUpdatedSystemClockOffset");
  var a51 = FY((A, B) => {
    if (!B) {
      throw new Error(`Property \`${A}\` is not resolved for AWS SDK SigV4Auth`);
    }
    return B;
  }, "throwSigningPropertyError");
  var gZ0 = FY(async A => {
    let B = a51("context", A.context);
    let Q = a51("config", A.config);
    let Z = B.endpointV2?.properties?.authSchemes?.[0];
    let Y = await a51("signer", Q.signer)(Z);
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
  var uZ0 = class {
    static {
      FY(this, "AwsSdkSigV4Signer");
    }
    async sign(A, B, Q) {
      if (!Pg4.HttpRequest.isInstance(A)) {
        throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
      }
      let Z = await gZ0(Q);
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
        signingDate: hZ0(G.systemClockOffset),
        signingRegion: I,
        signingService: W
      });
    }
    errorHandler(A) {
      return B => {
        let Q = B.ServerTime ?? dD2(B.$response);
        if (Q) {
          let Z = a51("config", A.config);
          let G = Z.systemClockOffset;
          Z.systemClockOffset = cD2(Q, Z.systemClockOffset);
          if (Z.systemClockOffset !== G && B.$metadata) {
            B.$metadata.clockSkewCorrected = true;
          }
        }
        throw B;
      };
    }
    successHandler(A, B) {
      let Q = dD2(A);
      if (Q) {
        let Z = a51("config", B.config);
        Z.systemClockOffset = cD2(Q, Z.systemClockOffset);
      }
    }
  };
  var yg4 = uZ0;
  var kg4 = bz();
  var _g4 = class extends uZ0 {
    static {
      FY(this, "AwsSdkSigV4ASigner");
    }
    async sign(A, B, Q) {
      if (!kg4.HttpRequest.isInstance(A)) {
        throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
      }
      let {
        config: Z,
        signer: G,
        signingRegion: Y,
        signingRegionSet: I,
        signingName: W
      } = await gZ0(Q);
      let X = ((await Z.sigv4aSigningRegionSet?.()) ?? I ?? [Y]).join(",");
      return await G.sign(A, {
        signingDate: hZ0(Z.systemClockOffset),
        signingRegion: X,
        signingService: W
      });
    }
  };
  var lD2 = FY(A => typeof A === "string" && A.length > 0 ? A.split(",").map(B => B.trim()) : [], "getArrayForCommaSeparatedString");
  var rD2 = FY(A => `AWS_BEARER_TOKEN_${A.replace(/[\s-]/g, "_").toUpperCase()}`, "getBearerTokenEnvKey");
  var pD2 = "AWS_AUTH_SCHEME_PREFERENCE";
  var iD2 = "auth_scheme_preference";
  var xg4 = {
    environmentVariableSelector: FY((A, B) => {
      if (B?.signingName) {
        if (rD2(B.signingName) in A) {
          return ["httpBearerAuth"];
        }
      }
      if (!(pD2 in A)) {
        return;
      }
      return lD2(A[pD2]);
    }, "environmentVariableSelector"),
    configFileSelector: FY(A => {
      if (!(iD2 in A)) {
        return;
      }
      return lD2(A[iD2]);
    }, "configFileSelector"),
    default: []
  };
  var vg4 = zB();
  var nD2 = nB();
  var bg4 = FY(A => {
    A.sigv4aSigningRegionSet = vg4.normalizeProvider(A.sigv4aSigningRegionSet);
    return A;
  }, "resolveAwsSdkSigV4AConfig");
  var fg4 = {
    environmentVariableSelector(A) {
      if (A.AWS_SIGV4A_SIGNING_REGION_SET) {
        return A.AWS_SIGV4A_SIGNING_REGION_SET.split(",").map(B => B.trim());
      }
      throw new nD2.ProviderError("AWS_SIGV4A_SIGNING_REGION_SET not set in env.", {
        tryNextLink: true
      });
    },
    configFileSelector(A) {
      if (A.sigv4a_signing_region_set) {
        return (A.sigv4a_signing_region_set ?? "").split(",").map(B => B.trim());
      }
      throw new nD2.ProviderError("sigv4a_signing_region_set not set in profile.", {
        tryNextLink: true
      });
    },
    default: undefined
  };
  var hg4 = FU();
  var lg = zB();
  var aD2 = mD2();
  var oD2 = FY(A => {
    let B = A.credentials;
    let Q = !!A.credentials;
    let Z = undefined;
    Object.defineProperty(A, "credentials", {
      set(X) {
        if (X && X !== B && X !== Z) {
          Q = true;
        }
        B = X;
        let F = tD2(A, {
          credentials: B,
          credentialDefaultProvider: A.credentialDefaultProvider
        });
        let V = eD2(A, F);
        if (Q && !V.attributed) {
          Z = FY(async K => V(K).then(H => hg4.setCredentialFeature(H, "CREDENTIALS_CODE", "e")), "resolvedCredentials");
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
      W = lg.normalizeProvider(A.signer);
    } else if (A.regionInfoProvider) {
      W = FY(() => lg.normalizeProvider(A.region)().then(async X => [(await A.regionInfoProvider(X, {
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
        return new (A.signerConstructor || aD2.SignatureV4)(H);
      }), "signer");
    } else {
      W = FY(async X => {
        X = Object.assign({}, {
          name: "sigv4",
          signingName: A.signingName || A.defaultSigningName,
          signingRegion: await lg.normalizeProvider(A.region)(),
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
        return new (A.signerConstructor || aD2.SignatureV4)(K);
      }, "signer");
    }
    return Object.assign(A, {
      systemClockOffset: Y,
      signingEscapePath: G,
      signer: W
    });
  }, "resolveAwsSdkSigV4Config");
  var gg4 = oD2;
  function tD2(A, {
    credentials: B,
    credentialDefaultProvider: Q
  }) {
    let Z;
    if (B) {
      if (!B?.memoized) {
        Z = lg.memoizeIdentityProvider(B, lg.isIdentityExpired, lg.doesIdentityRequireRefresh);
      } else {
        Z = B;
      }
    } else if (Q) {
      Z = lg.normalizeProvider(Q(Object.assign({}, A, {
        parentClientConfig: A
      })));
    } else {
      Z = FY(async () => {
        throw new Error("@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.");
      }, "credentialsProvider");
    }
    Z.memoized = true;
    return Z;
  }
  FY(tD2, "normalizeCredentialProvider");
  function eD2(A, B) {
    if (B.configBound) {
      return B;
    }
    let Q = FY(async Z => B({
      ...Z,
      callerClientConfig: A
    }), "fn");
    Q.memoized = B.memoized;
    Q.configBound = true;
    return Q;
  }
  FY(eD2, "bindCallerConfig");
}