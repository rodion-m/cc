(mL8, A52) => {
  var {
    defineProperty: DN1,
    getOwnPropertyDescriptor: NU4,
    getOwnPropertyNames: a62
  } = Object;
  var LU4 = Object.prototype.hasOwnProperty;
  var CN1 = (A, B) => DN1(A, "name", {
    value: B,
    configurable: true
  });
  var MU4 = (A, B) => function Q() {
    if (A) {
      B = A[a62(A)[0]](A = 0);
    }
    return B;
  };
  var s62 = (A, B) => {
    for (var Q in B) {
      DN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var OU4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of a62(B)) {
        if (!LU4.call(A, G) && G !== Q) {
          DN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = NU4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var RU4 = A => OU4(DN1({}, "__esModule", {
    value: true
  }), A);
  var r62 = {};
  s62(r62, {
    GetRoleCredentialsCommand: () => W50.GetRoleCredentialsCommand,
    SSOClient: () => W50.SSOClient
  });
  var W50;
  var TU4 = MU4({
    "src/loadSso.ts"() {
      W50 = j42();
    }
  });
  var o62 = {};
  s62(o62, {
    fromSSO: () => SU4,
    isSsoProfile: () => t62,
    validateSsoProfile: () => e62
  });
  A52.exports = RU4(o62);
  var t62 = CN1(A => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile");
  var i62 = pC();
  var PU4 = p62();
  var e$ = nB();
  var zN1 = W7();
  var C51 = false;
  var n62 = CN1(async ({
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
        let b = await PU4.fromSso({
          profile: J
        })();
        F = {
          accessToken: b.token,
          expiresAt: new Date(b.expiration).toISOString()
        };
      } catch (b) {
        throw new e$.CredentialsProviderError(b.message, {
          tryNextLink: C51,
          logger: X
        });
      }
    } else {
      try {
        F = await zN1.getSSOTokenFromFile(A);
      } catch (b) {
        throw new e$.CredentialsProviderError("The SSO session associated with this profile is invalid. To refresh this SSO session run aws sso login with the corresponding profile.", {
          tryNextLink: C51,
          logger: X
        });
      }
    }
    if (new Date(F.expiresAt).getTime() - Date.now() <= 0) {
      throw new e$.CredentialsProviderError("The SSO session associated with this profile has expired. To refresh this SSO session run aws sso login with the corresponding profile.", {
        tryNextLink: C51,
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
      TU4();
      return r62;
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
      throw new e$.CredentialsProviderError(b, {
        tryNextLink: C51,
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
      throw new e$.CredentialsProviderError("SSO returns an invalid temporary credential.", {
        tryNextLink: C51,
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
      i62.setCredentialFeature(_, "CREDENTIALS_SSO", "s");
    } else {
      i62.setCredentialFeature(_, "CREDENTIALS_SSO_LEGACY", "u");
    }
    return _;
  }, "resolveSSOCredentials");
  var e62 = CN1((A, B) => {
    let {
      sso_start_url: Q,
      sso_account_id: Z,
      sso_region: G,
      sso_role_name: Y
    } = A;
    if (!Q || !Z || !G || !Y) {
      throw new e$.CredentialsProviderError(`Profile is configured with invalid SSO credentials. Required parameters "sso_account_id", "sso_region", "sso_role_name", "sso_start_url". Got ${Object.keys(A).join(", ")}
Reference: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html`, {
        tryNextLink: false,
        logger: B
      });
    }
    return A;
  }, "validateSsoProfile");
  var SU4 = CN1((A = {}) => async ({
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
    let J = zN1.getProfileName({
      profile: A.profile ?? B?.profile
    });
    if (!Q && !Z && !G && !Y && !I) {
      let F = (await zN1.parseKnownFiles(A))[J];
      if (!F) {
        throw new e$.CredentialsProviderError(`Profile ${J} was not found.`, {
          logger: A.logger
        });
      }
      if (!t62(F)) {
        throw new e$.CredentialsProviderError(`Profile ${J} is not configured with SSO credentials.`, {
          logger: A.logger
        });
      }
      if (F?.sso_session) {
        let w = (await zN1.loadSsoSessionData(A))[F.sso_session];
        let L = ` configurations in profile ${J} and sso-session ${F.sso_session}`;
        if (G && G !== w.sso_region) {
          throw new e$.CredentialsProviderError("Conflicting SSO region" + L, {
            tryNextLink: false,
            logger: A.logger
          });
        }
        if (Q && Q !== w.sso_start_url) {
          throw new e$.CredentialsProviderError("Conflicting SSO start_url" + L, {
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
      } = e62(F, A.logger);
      return n62({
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
      throw new e$.CredentialsProviderError("Incomplete configuration. The fromSSO() argument hash must include \"ssoStartUrl\", \"ssoAccountId\", \"ssoRegion\", \"ssoRoleName\"", {
        tryNextLink: false,
        logger: A.logger
      });
    } else {
      return n62({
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