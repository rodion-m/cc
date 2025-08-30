(bz8, AjA) => {
  var {
    create: Bv9,
    defineProperty: Q41,
    getOwnPropertyDescriptor: Qv9,
    getOwnPropertyNames: Zv9,
    getPrototypeOf: Gv9
  } = Object;
  var Yv9 = Object.prototype.hasOwnProperty;
  var _U1 = (A, B) => Q41(A, "name", {
    value: B,
    configurable: true
  });
  var Iv9 = (A, B) => {
    for (var Q in B) {
      Q41(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var rSA = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Zv9(B)) {
        if (!Yv9.call(A, G) && G !== Q) {
          Q41(A, G, {
            get: () => B[G],
            enumerable: !(Z = Qv9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var fn = (A, B, Q) => {
    Q = A != null ? Bv9(Gv9(A)) : {};
    return rSA(B || !A || !A.__esModule ? Q41(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var Wv9 = A => rSA(Q41({}, "__esModule", {
    value: true
  }), A);
  var oSA = {};
  Iv9(oSA, {
    credentialsTreatedAsExpired: () => eSA,
    credentialsWillNeedRefresh: () => tSA,
    defaultProvider: () => Fv9
  });
  AjA.exports = Wv9(oSA);
  var _00 = Y10();
  var Jv9 = W7();
  var uh = nB();
  var aSA = "AWS_EC2_METADATA_DISABLED";
  var Xv9 = _U1(async A => {
    let {
      ENV_CMDS_FULL_URI: B,
      ENV_CMDS_RELATIVE_URI: Q,
      fromContainerMetadata: Z,
      fromInstanceMetadata: G
    } = await Promise.resolve().then(() => fn(bI()));
    if (process.env[Q] || process.env[B]) {
      A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromHttp/fromContainerMetadata");
      let {
        fromHttp: Y
      } = await Promise.resolve().then(() => fn(H10()));
      return uh.chain(Y(A), Z(A));
    }
    if (process.env[aSA] && process.env[aSA] !== "false") {
      return async () => {
        throw new uh.CredentialsProviderError("EC2 Instance Metadata Service access disabled", {
          logger: A.logger
        });
      };
    }
    A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata");
    return G(A);
  }, "remoteProvider");
  var sSA = false;
  var Fv9 = _U1((A = {}) => uh.memoize(uh.chain(async () => {
    if (A.profile ?? process.env[Jv9.ENV_PROFILE]) {
      if (process.env[_00.ENV_KEY] && process.env[_00.ENV_SECRET]) {
        if (!sSA) {
          (A.logger?.warn && A.logger?.constructor?.name !== "NoOpLogger" ? A.logger.warn : console.warn)(`@aws-sdk/credential-provider-node - defaultProvider::fromEnv WARNING:
    Multiple credential sources detected: 
    Both AWS_PROFILE and the pair AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY static credentials are set.
    This SDK will proceed with the AWS_PROFILE value.
    
    However, a future version may change this behavior to prefer the ENV static credentials.
    Please ensure that your environment only sets either the AWS_PROFILE or the
    AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY pair.
`);
          sSA = true;
        }
      }
      throw new uh.CredentialsProviderError("AWS_PROFILE is set, skipping fromEnv provider.", {
        logger: A.logger,
        tryNextLink: true
      });
    }
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromEnv");
    return _00.fromEnv(A)();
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
      throw new uh.CredentialsProviderError("Skipping SSO provider in default chain (inputs do not include SSO fields).", {
        logger: A.logger
      });
    }
    let {
      fromSSO: I
    } = await Promise.resolve().then(() => fn(f10()));
    return I(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromIni");
    let {
      fromIni: B
    } = await Promise.resolve().then(() => fn(nSA()));
    return B(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromProcess");
    let {
      fromProcess: B
    } = await Promise.resolve().then(() => fn(R00()));
    return B(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromTokenFile");
    let {
      fromTokenFile: B
    } = await Promise.resolve().then(() => fn(j00()));
    return B(A)();
  }, async () => {
    A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::remoteProvider");
    return (await Xv9(A))();
  }, async () => {
    throw new uh.CredentialsProviderError("Could not load credentials from any providers", {
      tryNextLink: false,
      logger: A.logger
    });
  }), eSA, tSA), "defaultProvider");
  var tSA = _U1(A => A?.expiration !== undefined, "credentialsWillNeedRefresh");
  var eSA = _U1(A => A?.expiration !== undefined && A.expiration.getTime() - Date.now() < 300000, "credentialsTreatedAsExpired");
}