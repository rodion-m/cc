(LR8, cV2) => {
  var {
    create: c_4,
    defineProperty: c51,
    getOwnPropertyDescriptor: l_4,
    getOwnPropertyNames: p_4,
    getPrototypeOf: i_4
  } = Object;
  var n_4 = Object.prototype.hasOwnProperty;
  var TL1 = (A, B) => c51(A, "name", {
    value: B,
    configurable: true
  });
  var a_4 = (A, B) => {
    for (var Q in B) {
      c51(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var gV2 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of p_4(B)) {
        if (!n_4.call(A, G) && G !== Q) {
          c51(A, G, {
            get: () => B[G],
            enumerable: !(Z = l_4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var br = (A, B, Q) => {
    Q = A != null ? c_4(i_4(A)) : {};
    return gV2(B || !A || !A.__esModule ? c51(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var s_4 = A => gV2(c51({}, "__esModule", {
    value: true
  }), A);
  var uV2 = {};
  a_4(uV2, {
    credentialsTreatedAsExpired: () => dV2,
    credentialsWillNeedRefresh: () => mV2,
    defaultProvider: () => t_4
  });
  cV2.exports = s_4(uV2);
  var ZZ0 = h70();
  var r_4 = W7();
  var dg = nB();
  var fV2 = "AWS_EC2_METADATA_DISABLED";
  var o_4 = TL1(async A => {
    let {
      ENV_CMDS_FULL_URI: B,
      ENV_CMDS_RELATIVE_URI: Q,
      fromContainerMetadata: Z,
      fromInstanceMetadata: G
    } = await Promise.resolve().then(() => br(bI()));
    if (process.env[Q] || process.env[B]) {
      A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromHttp/fromContainerMetadata");
      let {
        fromHttp: Y
      } = await Promise.resolve().then(() => br(m70()));
      return dg.chain(Y(A), Z(A));
    }
    if (process.env[fV2] && process.env[fV2] !== "false") {
      return async () => {
        throw new dg.CredentialsProviderError("EC2 Instance Metadata Service access disabled", {
          logger: A.logger
        });
      };
    }
    A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata");
    return G(A);
  }, "remoteProvider");
  var hV2 = false;
  var t_4 = TL1((A = {}) => dg.memoize(dg.chain(async () => {
    if (A.profile ?? process.env[r_4.ENV_PROFILE]) {
      if (process.env[ZZ0.ENV_KEY] && process.env[ZZ0.ENV_SECRET]) {
        if (!hV2) {
          (A.logger?.warn && A.logger?.constructor?.name !== "NoOpLogger" ? A.logger.warn : console.warn)(`@aws-sdk/credential-provider-node - defaultProvider::fromEnv WARNING:
    Multiple credential sources detected: 
    Both AWS_PROFILE and the pair AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY static credentials are set.
    This SDK will proceed with the AWS_PROFILE value.
    
    However, a future version may change this behavior to prefer the ENV static credentials.
    Please ensure that your environment only sets either the AWS_PROFILE or the
    AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY pair.
`);
          hV2 = true;
        }
      }
      throw new dg.CredentialsProviderError("AWS_PROFILE is set, skipping fromEnv provider.", {
        logger: A.logger,
        tryNextLink: true
      });
    }
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromEnv");
    return ZZ0.fromEnv(A)();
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
      throw new dg.CredentialsProviderError("Skipping SSO provider in default chain (inputs do not include SSO fields).", {
        logger: A.logger
      });
    }
    let {
      fromSSO: I
    } = await Promise.resolve().then(() => br(W30()));
    return I(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromIni");
    let {
      fromIni: B
    } = await Promise.resolve().then(() => br(bV2()));
    return B(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromProcess");
    let {
      fromProcess: B
    } = await Promise.resolve().then(() => br(r30()));
    return B(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromTokenFile");
    let {
      fromTokenFile: B
    } = await Promise.resolve().then(() => br(AZ0()));
    return B(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::remoteProvider");
    return (await o_4(A))();
  }, async () => {
    throw new dg.CredentialsProviderError("Could not load credentials from any providers", {
      tryNextLink: false,
      logger: A.logger
    });
  }), dV2, mV2), "defaultProvider");
  var mV2 = TL1(A => A?.expiration !== undefined, "credentialsWillNeedRefresh");
  var dV2 = TL1(A => A?.expiration !== undefined && A.expiration.getTime() - Date.now() < 300000, "credentialsTreatedAsExpired");
}