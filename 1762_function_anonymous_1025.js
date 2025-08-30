(kE8, _iA) => {
  var {
    create: tB4,
    defineProperty: m41,
    getOwnPropertyDescriptor: eB4,
    getOwnPropertyNames: AQ4,
    getPrototypeOf: BQ4
  } = Object;
  var QQ4 = Object.prototype.hasOwnProperty;
  var S$1 = (A, B) => m41(A, "name", {
    value: B,
    configurable: true
  });
  var ZQ4 = (A, B) => {
    for (var Q in B) {
      m41(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var SiA = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of AQ4(B)) {
        if (!QQ4.call(A, G) && G !== Q) {
          m41(A, G, {
            get: () => B[G],
            enumerable: !(Z = eB4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Ta = (A, B, Q) => {
    Q = A != null ? tB4(BQ4(A)) : {};
    return SiA(B || !A || !A.__esModule ? m41(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var GQ4 = A => SiA(m41({}, "__esModule", {
    value: true
  }), A);
  var jiA = {};
  ZQ4(jiA, {
    credentialsTreatedAsExpired: () => kiA,
    credentialsWillNeedRefresh: () => yiA,
    defaultProvider: () => WQ4
  });
  _iA.exports = GQ4(jiA);
  var HQ0 = LA0();
  var YQ4 = W7();
  var ah = nB();
  var TiA = "AWS_EC2_METADATA_DISABLED";
  var IQ4 = S$1(async A => {
    let {
      ENV_CMDS_FULL_URI: B,
      ENV_CMDS_RELATIVE_URI: Q,
      fromContainerMetadata: Z,
      fromInstanceMetadata: G
    } = await Promise.resolve().then(() => Ta(bI()));
    if (process.env[Q] || process.env[B]) {
      A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromHttp/fromContainerMetadata");
      let {
        fromHttp: Y
      } = await Promise.resolve().then(() => Ta(uA0()));
      return ah.chain(Y(A), Z(A));
    }
    if (process.env[TiA] && process.env[TiA] !== "false") {
      return async () => {
        throw new ah.CredentialsProviderError("EC2 Instance Metadata Service access disabled", {
          logger: A.logger
        });
      };
    }
    A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata");
    return G(A);
  }, "remoteProvider");
  var PiA = false;
  var WQ4 = S$1((A = {}) => ah.memoize(ah.chain(async () => {
    if (A.profile ?? process.env[YQ4.ENV_PROFILE]) {
      if (process.env[HQ0.ENV_KEY] && process.env[HQ0.ENV_SECRET]) {
        if (!PiA) {
          (A.logger?.warn && A.logger?.constructor?.name !== "NoOpLogger" ? A.logger.warn : console.warn)(`@aws-sdk/credential-provider-node - defaultProvider::fromEnv WARNING:
    Multiple credential sources detected: 
    Both AWS_PROFILE and the pair AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY static credentials are set.
    This SDK will proceed with the AWS_PROFILE value.
    
    However, a future version may change this behavior to prefer the ENV static credentials.
    Please ensure that your environment only sets either the AWS_PROFILE or the
    AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY pair.
`);
          PiA = true;
        }
      }
      throw new ah.CredentialsProviderError("AWS_PROFILE is set, skipping fromEnv provider.", {
        logger: A.logger,
        tryNextLink: true
      });
    }
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromEnv");
    return HQ0.fromEnv(A)();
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
      throw new ah.CredentialsProviderError("Skipping SSO provider in default chain (inputs do not include SSO fields).", {
        logger: A.logger
      });
    }
    let {
      fromSSO: I
    } = await Promise.resolve().then(() => Ta(EB0()));
    return I(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromIni");
    let {
      fromIni: B
    } = await Promise.resolve().then(() => Ta(RiA()));
    return B(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromProcess");
    let {
      fromProcess: B
    } = await Promise.resolve().then(() => Ta(IQ0()));
    return B(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromTokenFile");
    let {
      fromTokenFile: B
    } = await Promise.resolve().then(() => Ta(FQ0()));
    return B(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::remoteProvider");
    return (await IQ4(A))();
  }, async () => {
    throw new ah.CredentialsProviderError("Could not load credentials from any providers", {
      tryNextLink: false,
      logger: A.logger
    });
  }), kiA, yiA), "defaultProvider");
  var yiA = S$1(A => A?.expiration !== undefined, "credentialsWillNeedRefresh");
  var kiA = S$1(A => A?.expiration !== undefined && A.expiration.getTime() - Date.now() < 300000, "credentialsTreatedAsExpired");
}