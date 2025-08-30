(Cz8, aTA) => {
  var {
    defineProperty: TU1,
    getOwnPropertyDescriptor: Wk9,
    getOwnPropertyNames: dTA
  } = Object;
  var Jk9 = Object.prototype.hasOwnProperty;
  var PU1 = (A, B) => TU1(A, "name", {
    value: B,
    configurable: true
  });
  var Xk9 = (A, B) => function Q() {
    if (A) {
      B = A[dTA(A)[0]](A = 0);
    }
    return B;
  };
  var cTA = (A, B) => {
    for (var Q in B) {
      TU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Fk9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of dTA(B)) {
        if (!Jk9.call(A, G) && G !== Q) {
          TU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Wk9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Vk9 = A => Fk9(TU1({}, "__esModule", {
    value: true
  }), A);
  var lTA = {};
  cTA(lTA, {
    GetRoleCredentialsCommand: () => b10.GetRoleCredentialsCommand,
    SSOClient: () => b10.SSOClient
  });
  var b10;
  var Kk9 = Xk9({
    "src/loadSso.ts"() {
      b10 = ORA();
    }
  });
  var pTA = {};
  cTA(pTA, {
    fromSSO: () => zk9,
    isSsoProfile: () => iTA,
    validateSsoProfile: () => nTA
  });
  aTA.exports = Vk9(pTA);
  var iTA = PU1(A => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile");
  var uTA = k$();
  var Hk9 = v10();
  var f$ = nB();
  var RU1 = W7();
  var o91 = false;
  var mTA = PU1(async ({
    ssoStartUrl: A,
    ssoSession: B,
    ssoAccountId: Q,
    ssoRegion: Z,
    ssoRoleName: G,
    ssoClient: Y,
    clientConfig: I,
    parentClientConfig: W,
    profile: J,
    logger: X
  }) => {
    let F;
    let V = "To refresh this SSO session run aws sso login with the corresponding profile.";
    if (B) {
      try {
        let b = await Hk9.fromSso({
          profile: J
        })();
        F = {
          accessToken: b.token,
          expiresAt: new Date(b.expiration).toISOString()
        };
      } catch (b) {
        throw new f$.CredentialsProviderError(b.message, {
          tryNextLink: o91,
          logger: X
        });
      }
    } else {
      try {
        F = await RU1.getSSOTokenFromFile(A);
      } catch (b) {
        throw new f$.CredentialsProviderError("The SSO session associated with this profile is invalid. To refresh this SSO session run aws sso login with the corresponding profile.", {
          tryNextLink: o91,
          logger: X
        });
      }
    }
    if (new Date(F.expiresAt).getTime() - Date.now() <= 0) {
      throw new f$.CredentialsProviderError("The SSO session associated with this profile has expired. To refresh this SSO session run aws sso login with the corresponding profile.", {
        tryNextLink: o91,
        logger: X
      });
    }
    let {
      accessToken: K
    } = F;
    let {
      SSOClient: H,
      GetRoleCredentialsCommand: z
    } = await Promise.resolve().then(() => {
      Kk9();
      return lTA;
    });
    let D = Y || new H(Object.assign({}, I ?? {}, {
      logger: I?.logger ?? W?.logger,
      region: I?.region ?? Z
    }));
    let C;
    try {
      C = await D.send(new z({
        accountId: Q,
        roleName: G,
        accessToken: K
      }));
    } catch (b) {
      throw new f$.CredentialsProviderError(b, {
        tryNextLink: o91,
        logger: X
      });
    }
    let {
      roleCredentials: {
        accessKeyId: w,
        secretAccessKey: L,
        sessionToken: N,
        expiration: T,
        credentialScope: M,
        accountId: P
      } = {}
    } = C;
    if (!w || !L || !N || !T) {
      throw new f$.CredentialsProviderError("SSO returns an invalid temporary credential.", {
        tryNextLink: o91,
        logger: X
      });
    }
    let _ = {
      accessKeyId: w,
      secretAccessKey: L,
      sessionToken: N,
      expiration: new Date(T),
      ...(M && {
        credentialScope: M
      }),
      ...(P && {
        accountId: P
      })
    };
    if (B) {
      uTA.setCredentialFeature(_, "CREDENTIALS_SSO", "s");
    } else {
      uTA.setCredentialFeature(_, "CREDENTIALS_SSO_LEGACY", "u");
    }
    return _;
  }, "resolveSSOCredentials");
  var nTA = PU1((A, B) => {
    let {
      sso_start_url: Q,
      sso_account_id: Z,
      sso_region: G,
      sso_role_name: Y
    } = A;
    if (!Q || !Z || !G || !Y) {
      throw new f$.CredentialsProviderError(`Profile is configured with invalid SSO credentials. Required parameters "sso_account_id", "sso_region", "sso_role_name", "sso_start_url". Got ${Object.keys(A).join(", ")}
Reference: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html`, {
        tryNextLink: false,
        logger: B
      });
    }
    return A;
  }, "validateSsoProfile");
  var zk9 = PU1((A = {}) => async ({
    callerClientConfig: B
  } = {}) => {
    A.logger?.debug("@aws-sdk/credential-provider-sso - fromSSO");
    let {
      ssoStartUrl: Q,
      ssoAccountId: Z,
      ssoRegion: G,
      ssoRoleName: Y,
      ssoSession: I
    } = A;
    let {
      ssoClient: W
    } = A;
    let J = RU1.getProfileName({
      profile: A.profile ?? B?.profile
    });
    if (!Q && !Z && !G && !Y && !I) {
      let F = (await RU1.parseKnownFiles(A))[J];
      if (!F) {
        throw new f$.CredentialsProviderError(`Profile ${J} was not found.`, {
          logger: A.logger
        });
      }
      if (!iTA(F)) {
        throw new f$.CredentialsProviderError(`Profile ${J} is not configured with SSO credentials.`, {
          logger: A.logger
        });
      }
      if (F?.sso_session) {
        let w = (await RU1.loadSsoSessionData(A))[F.sso_session];
        let L = ` configurations in profile ${J} and sso-session ${F.sso_session}`;
        if (G && G !== w.sso_region) {
          throw new f$.CredentialsProviderError("Conflicting SSO region" + L, {
            tryNextLink: false,
            logger: A.logger
          });
        }
        if (Q && Q !== w.sso_start_url) {
          throw new f$.CredentialsProviderError("Conflicting SSO start_url" + L, {
            tryNextLink: false,
            logger: A.logger
          });
        }
        F.sso_region = w.sso_region;
        F.sso_start_url = w.sso_start_url;
      }
      let {
        sso_start_url: V,
        sso_account_id: K,
        sso_region: H,
        sso_role_name: z,
        sso_session: D
      } = nTA(F, A.logger);
      return mTA({
        ssoStartUrl: V,
        ssoSession: D,
        ssoAccountId: K,
        ssoRegion: H,
        ssoRoleName: z,
        ssoClient: W,
        clientConfig: A.clientConfig,
        parentClientConfig: A.parentClientConfig,
        profile: J
      });
    } else if (!Q || !Z || !G || !Y) {
      throw new f$.CredentialsProviderError("Incomplete configuration. The fromSSO() argument hash must include \"ssoStartUrl\", \"ssoAccountId\", \"ssoRegion\", \"ssoRoleName\"", {
        tryNextLink: false,
        logger: A.logger
      });
    } else {
      return mTA({
        ssoStartUrl: Q,
        ssoSession: I,
        ssoAccountId: Z,
        ssoRegion: G,
        ssoRoleName: Y,
        ssoClient: W,
        clientConfig: A.clientConfig,
        parentClientConfig: A.parentClientConfig,
        profile: J
      });
    }
  }, "fromSSO");
}