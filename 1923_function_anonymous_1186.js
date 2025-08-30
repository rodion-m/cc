(WM8, I72) => {
  var {
    create: Cw4,
    defineProperty: q51,
    getOwnPropertyDescriptor: Uw4,
    getOwnPropertyNames: Ew4,
    getPrototypeOf: $w4
  } = Object;
  var ww4 = Object.prototype.hasOwnProperty;
  var qN1 = (A, B) => q51(A, "name", {
    value: B,
    configurable: true
  });
  var qw4 = (A, B) => {
    for (var Q in B) {
      q51(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Q72 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Ew4(B)) {
        if (!ww4.call(A, G) && G !== Q) {
          q51(A, G, {
            get: () => B[G],
            enumerable: !(Z = Uw4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Ar = (A, B, Q) => {
    Q = A != null ? Cw4($w4(A)) : {};
    return Q72(B || !A || !A.__esModule ? q51(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var Nw4 = A => Q72(q51({}, "__esModule", {
    value: true
  }), A);
  var Z72 = {};
  qw4(Z72, {
    credentialsTreatedAsExpired: () => Y72,
    credentialsWillNeedRefresh: () => G72,
    defaultProvider: () => Ow4
  });
  I72.exports = Nw4(Z72);
  var G80 = g60();
  var Lw4 = W7();
  var jg = nB();
  var A72 = "AWS_EC2_METADATA_DISABLED";
  var Mw4 = qN1(async A => {
    let {
      ENV_CMDS_FULL_URI: B,
      ENV_CMDS_RELATIVE_URI: Q,
      fromContainerMetadata: Z,
      fromInstanceMetadata: G
    } = await Promise.resolve().then(() => Ar(bI()));
    if (process.env[Q] || process.env[B]) {
      A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromHttp/fromContainerMetadata");
      let {
        fromHttp: Y
      } = await Promise.resolve().then(() => Ar(d60()));
      return jg.chain(Y(A), Z(A));
    }
    if (process.env[A72] && process.env[A72] !== "false") {
      return async () => {
        throw new jg.CredentialsProviderError("EC2 Instance Metadata Service access disabled", {
          logger: A.logger
        });
      };
    }
    A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata");
    return G(A);
  }, "remoteProvider");
  var B72 = false;
  var Ow4 = qN1((A = {}) => jg.memoize(jg.chain(async () => {
    if (A.profile ?? process.env[Lw4.ENV_PROFILE]) {
      if (process.env[G80.ENV_KEY] && process.env[G80.ENV_SECRET]) {
        if (!B72) {
          (A.logger?.warn && A.logger?.constructor?.name !== "NoOpLogger" ? A.logger.warn : console.warn)(`@aws-sdk/credential-provider-node - defaultProvider::fromEnv WARNING:
    Multiple credential sources detected: 
    Both AWS_PROFILE and the pair AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY static credentials are set.
    This SDK will proceed with the AWS_PROFILE value.
    
    However, a future version may change this behavior to prefer the ENV static credentials.
    Please ensure that your environment only sets either the AWS_PROFILE or the
    AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY pair.
`);
          B72 = true;
        }
      }
      throw new jg.CredentialsProviderError("AWS_PROFILE is set, skipping fromEnv provider.", {
        logger: A.logger,
        tryNextLink: true
      });
    }
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromEnv");
    return G80.fromEnv(A)();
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
      throw new jg.CredentialsProviderError("Skipping SSO provider in default chain (inputs do not include SSO fields).", {
        logger: A.logger
      });
    }
    let {
      fromSSO: I
    } = await Promise.resolve().then(() => Ar(J50()));
    return I(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromIni");
    let {
      fromIni: B
    } = await Promise.resolve().then(() => Ar(e82()));
    return B(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromProcess");
    let {
      fromProcess: B
    } = await Promise.resolve().then(() => Ar(o50()));
    return B(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromTokenFile");
    let {
      fromTokenFile: B
    } = await Promise.resolve().then(() => Ar(B80()));
    return B(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::remoteProvider");
    return (await Mw4(A))();
  }, async () => {
    throw new jg.CredentialsProviderError("Could not load credentials from any providers", {
      tryNextLink: false,
      logger: A.logger
    });
  }), Y72, G72), "defaultProvider");
  var G72 = qN1(A => A?.expiration !== undefined, "credentialsWillNeedRefresh");
  var Y72 = qN1(A => A?.expiration !== undefined && A.expiration.getTime() - Date.now() < 300000, "credentialsTreatedAsExpired");
}