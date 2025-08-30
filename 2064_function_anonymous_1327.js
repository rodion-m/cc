(AS8, gq2) => {
  var {
    create: In4,
    defineProperty: K81,
    getOwnPropertyDescriptor: Wn4,
    getOwnPropertyNames: Jn4,
    getPrototypeOf: Xn4
  } = Object;
  var Fn4 = Object.prototype.hasOwnProperty;
  var gM1 = (A, B) => K81(A, "name", {
    value: B,
    configurable: true
  });
  var Vn4 = (A, B) => {
    for (var Q in B) {
      K81(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var vq2 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Jn4(B)) {
        if (!Fn4.call(A, G) && G !== Q) {
          K81(A, G, {
            get: () => B[G],
            enumerable: !(Z = Wn4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Wo = (A, B, Q) => {
    Q = A != null ? In4(Xn4(A)) : {};
    return vq2(B || !A || !A.__esModule ? K81(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var Kn4 = A => vq2(K81({}, "__esModule", {
    value: true
  }), A);
  var bq2 = {};
  Vn4(bq2, {
    credentialsTreatedAsExpired: () => hq2,
    credentialsWillNeedRefresh: () => fq2,
    defaultProvider: () => Dn4
  });
  gq2.exports = Kn4(bq2);
  var zY0 = dL1();
  var Hn4 = W7();
  var tg = nB();
  var _q2 = "AWS_EC2_METADATA_DISABLED";
  var zn4 = gM1(async A => {
    let {
      ENV_CMDS_FULL_URI: B,
      ENV_CMDS_RELATIVE_URI: Q,
      fromContainerMetadata: Z,
      fromInstanceMetadata: G
    } = await Promise.resolve().then(() => Wo(bI()));
    if (process.env[Q] || process.env[B]) {
      A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromHttp/fromContainerMetadata");
      let {
        fromHttp: Y
      } = await Promise.resolve().then(() => Wo(uL1()));
      return tg.chain(Y(A), Z(A));
    }
    if (process.env[_q2] && process.env[_q2] !== "false") {
      return async () => {
        throw new tg.CredentialsProviderError("EC2 Instance Metadata Service access disabled", {
          logger: A.logger
        });
      };
    }
    A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata");
    return G(A);
  }, "remoteProvider");
  var xq2 = false;
  var Dn4 = gM1((A = {}) => tg.memoize(tg.chain(async () => {
    if (A.profile ?? process.env[Hn4.ENV_PROFILE]) {
      if (process.env[zY0.ENV_KEY] && process.env[zY0.ENV_SECRET]) {
        if (!xq2) {
          (A.logger?.warn && A.logger?.constructor?.name !== "NoOpLogger" ? A.logger.warn : console.warn)(`@aws-sdk/credential-provider-node - defaultProvider::fromEnv WARNING:
    Multiple credential sources detected: 
    Both AWS_PROFILE and the pair AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY static credentials are set.
    This SDK will proceed with the AWS_PROFILE value.
    
    However, a future version may change this behavior to prefer the ENV static credentials.
    Please ensure that your environment only sets either the AWS_PROFILE or the
    AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY pair.
`);
          xq2 = true;
        }
      }
      throw new tg.CredentialsProviderError("AWS_PROFILE is set, skipping fromEnv provider.", {
        logger: A.logger,
        tryNextLink: true
      });
    }
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromEnv");
    return zY0.fromEnv(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromSSO");
    let {
      ssoStartUrl: B,
      ssoAccountId: Q,
      ssoRegion: Z,
      ssoRoleName: G,
      ssoSession: Y
    } = A;
    if (!B && !Q && !Z && !G && !Y) {
      throw new tg.CredentialsProviderError("Skipping SSO provider in default chain (inputs do not include SSO fields).", {
        logger: A.logger
      });
    }
    let {
      fromSSO: I
    } = await Promise.resolve().then(() => Wo(fM1()));
    return I(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromIni");
    let {
      fromIni: B
    } = await Promise.resolve().then(() => Wo(HY0()));
    return B(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromProcess");
    let {
      fromProcess: B
    } = await Promise.resolve().then(() => Wo(NM1()));
    return B(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromTokenFile");
    let {
      fromTokenFile: B
    } = await Promise.resolve().then(() => Wo(X81()));
    return B(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::remoteProvider");
    return (await zn4(A))();
  }, async () => {
    throw new tg.CredentialsProviderError("Could not load credentials from any providers", {
      tryNextLink: false,
      logger: A.logger
    });
  }), hq2, fq2), "defaultProvider");
  var fq2 = gM1(A => A?.expiration !== undefined, "credentialsWillNeedRefresh");
  var hq2 = gM1(A => A?.expiration !== undefined && A.expiration.getTime() - Date.now() < 300000, "credentialsTreatedAsExpired");
}