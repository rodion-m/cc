(tC8, NhA) => {
  var {
    defineProperty: _E1,
    getOwnPropertyDescriptor: Xn9,
    getOwnPropertyNames: Fn9
  } = Object;
  var Vn9 = Object.prototype.hasOwnProperty;
  var bJ = (A, B) => _E1(A, "name", {
    value: B,
    configurable: true
  });
  var Kn9 = (A, B) => {
    for (var Q in B) {
      _E1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Hn9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Fn9(B)) {
        if (!Vn9.call(A, G) && G !== Q) {
          _E1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Xn9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var zn9 = A => Hn9(_E1({}, "__esModule", {
    value: true
  }), A);
  var EhA = {};
  Kn9(EhA, {
    AWSSDKSigV4Signer: () => En9,
    AwsSdkSigV4ASigner: () => wn9,
    AwsSdkSigV4Signer: () => Z20,
    NODE_SIGV4A_CONFIG_OPTIONS: () => Ln9,
    resolveAWSSDKSigV4Config: () => On9,
    resolveAwsSdkSigV4AConfig: () => Nn9,
    resolveAwsSdkSigV4Config: () => $hA,
    validateSigningProperties: () => Q20
  });
  NhA.exports = zn9(EhA);
  var Dn9 = K41();
  var Cn9 = K41();
  var zhA = bJ(A => Cn9.HttpResponse.isInstance(A) ? A.headers?.date ?? A.headers?.Date : undefined, "getDateHeader");
  var B20 = bJ(A => new Date(Date.now() + A), "getSkewCorrectedDate");
  var Un9 = bJ((A, B) => Math.abs(B20(B).getTime() - A) >= 300000, "isClockSkewed");
  var DhA = bJ((A, B) => {
    let Q = Date.parse(A);
    if (Un9(Q, B)) {
      return Q - Date.now();
    }
    return B;
  }, "getUpdatedSystemClockOffset");
  var H41 = bJ((A, B) => {
    if (!B) {
      throw new Error(`Property \`${A}\` is not resolved for AWS SDK SigV4Auth`);
    }
    return B;
  }, "throwSigningPropertyError");
  var Q20 = bJ(async A => {
    let B = H41("context", A.context);
    let Q = H41("config", A.config);
    let Z = B.endpointV2?.properties?.authSchemes?.[0];
    let Y = await H41("signer", Q.signer)(Z);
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
  var Z20 = class {
    static {
      bJ(this, "AwsSdkSigV4Signer");
    }
    async sign(A, B, Q) {
      if (!Dn9.HttpRequest.isInstance(A)) {
        throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
      }
      let Z = await Q20(Q);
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
        signingDate: B20(G.systemClockOffset),
        signingRegion: I,
        signingService: W
      });
    }
    errorHandler(A) {
      return B => {
        let Q = B.ServerTime ?? zhA(B.$response);
        if (Q) {
          let Z = H41("config", A.config);
          let G = Z.systemClockOffset;
          Z.systemClockOffset = DhA(Q, Z.systemClockOffset);
          if (Z.systemClockOffset !== G && B.$metadata) {
            B.$metadata.clockSkewCorrected = true;
          }
        }
        throw B;
      };
    }
    successHandler(A, B) {
      let Q = zhA(A);
      if (Q) {
        let Z = H41("config", B.config);
        Z.systemClockOffset = DhA(Q, Z.systemClockOffset);
      }
    }
  };
  var En9 = Z20;
  var $n9 = K41();
  var wn9 = class extends Z20 {
    static {
      bJ(this, "AwsSdkSigV4ASigner");
    }
    async sign(A, B, Q) {
      if (!$n9.HttpRequest.isInstance(A)) {
        throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
      }
      let {
        config: Z,
        signer: G,
        signingRegion: Y,
        signingRegionSet: I,
        signingName: W
      } = await Q20(Q);
      let X = ((await Z.sigv4aSigningRegionSet?.()) ?? I ?? [Y]).join(",");
      return await G.sign(A, {
        signingDate: B20(Z.systemClockOffset),
        signingRegion: X,
        signingService: W
      });
    }
  };
  var qn9 = zB();
  var ChA = nB();
  var Nn9 = bJ(A => {
    A.sigv4aSigningRegionSet = qn9.normalizeProvider(A.sigv4aSigningRegionSet);
    return A;
  }, "resolveAwsSdkSigV4AConfig");
  var Ln9 = {
    environmentVariableSelector(A) {
      if (A.AWS_SIGV4A_SIGNING_REGION_SET) {
        return A.AWS_SIGV4A_SIGNING_REGION_SET.split(",").map(B => B.trim());
      }
      throw new ChA.ProviderError("AWS_SIGV4A_SIGNING_REGION_SET not set in env.", {
        tryNextLink: true
      });
    },
    configFileSelector(A) {
      if (A.sigv4a_signing_region_set) {
        return (A.sigv4a_signing_region_set ?? "").split(",").map(B => B.trim());
      }
      throw new ChA.ProviderError("sigv4a_signing_region_set not set in profile.", {
        tryNextLink: true
      });
    },
    default: undefined
  };
  var Mn9 = uN();
  var ch = zB();
  var UhA = HhA();
  var $hA = bJ(A => {
    let B = A.credentials;
    let Q = !!A.credentials;
    let Z = undefined;
    Object.defineProperty(A, "credentials", {
      set(X) {
        if (X && X !== B && X !== Z) {
          Q = true;
        }
        B = X;
        let F = whA(A, {
          credentials: B,
          credentialDefaultProvider: A.credentialDefaultProvider
        });
        let V = qhA(A, F);
        if (Q && !V.attributed) {
          Z = bJ(async K => V(K).then(H => Mn9.setCredentialFeature(H, "CREDENTIALS_CODE", "e")), "resolvedCredentials");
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
      W = ch.normalizeProvider(A.signer);
    } else if (A.regionInfoProvider) {
      W = bJ(() => ch.normalizeProvider(A.region)().then(async X => [(await A.regionInfoProvider(X, {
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
        return new (A.signerConstructor || UhA.SignatureV4)(H);
      }), "signer");
    } else {
      W = bJ(async X => {
        X = Object.assign({}, {
          name: "sigv4",
          signingName: A.signingName || A.defaultSigningName,
          signingRegion: await ch.normalizeProvider(A.region)(),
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
        return new (A.signerConstructor || UhA.SignatureV4)(K);
      }, "signer");
    }
    return Object.assign(A, {
      systemClockOffset: Y,
      signingEscapePath: G,
      signer: W
    });
  }, "resolveAwsSdkSigV4Config");
  var On9 = $hA;
  function whA(A, {
    credentials: B,
    credentialDefaultProvider: Q
  }) {
    let Z;
    if (B) {
      if (!B?.memoized) {
        Z = ch.memoizeIdentityProvider(B, ch.isIdentityExpired, ch.doesIdentityRequireRefresh);
      } else {
        Z = B;
      }
    } else if (Q) {
      Z = ch.normalizeProvider(Q(Object.assign({}, A, {
        parentClientConfig: A
      })));
    } else {
      Z = bJ(async () => {
        throw new Error("@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.");
      }, "credentialsProvider");
    }
    Z.memoized = true;
    return Z;
  }
  bJ(whA, "normalizeCredentialProvider");
  function qhA(A, B) {
    if (B.configBound) {
      return B;
    }
    let Q = bJ(async Z => B({
      ...Z,
      callerClientConfig: A
    }), "fn");
    Q.memoized = B.memoized;
    Q.configBound = true;
    return Q;
  }
  bJ(qhA, "bindCallerConfig");
}