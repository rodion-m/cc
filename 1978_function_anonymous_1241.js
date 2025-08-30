(ZR8, fX2) => {
  var {
    defineProperty: qL1,
    getOwnPropertyDescriptor: sj4,
    getOwnPropertyNames: yX2
  } = Object;
  var rj4 = Object.prototype.hasOwnProperty;
  var NL1 = (A, B) => qL1(A, "name", {
    value: B,
    configurable: true
  });
  var oj4 = (A, B) => function Q() {
    if (A) {
      B = A[yX2(A)[0]](A = 0);
    }
    return B;
  };
  var kX2 = (A, B) => {
    for (var Q in B) {
      qL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var tj4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of yX2(B)) {
        if (!rj4.call(A, G) && G !== Q) {
          qL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = sj4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var ej4 = A => tj4(qL1({}, "__esModule", {
    value: true
  }), A);
  var _X2 = {};
  kX2(_X2, {
    GetRoleCredentialsCommand: () => I30.GetRoleCredentialsCommand,
    SSOClient: () => I30.SSOClient
  });
  var I30;
  var Ay4 = oj4({
    "src/loadSso.ts"() {
      I30 = HJ2();
    }
  });
  var xX2 = {};
  kX2(xX2, {
    fromSSO: () => Qy4,
    isSsoProfile: () => vX2,
    validateSsoProfile: () => bX2
  });
  fX2.exports = ej4(xX2);
  var vX2 = NL1(A => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile");
  var SX2 = Aw();
  var By4 = PX2();
  var Bw = nB();
  var wL1 = W7();
  var h51 = false;
  var jX2 = NL1(async ({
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
        let b = await By4.fromSso({
          profile: J
        })();
        F = {
          accessToken: b.token,
          expiresAt: new Date(b.expiration).toISOString()
        };
      } catch (b) {
        throw new Bw.CredentialsProviderError(b.message, {
          tryNextLink: h51,
          logger: X
        });
      }
    } else {
      try {
        F = await wL1.getSSOTokenFromFile(A);
      } catch (b) {
        throw new Bw.CredentialsProviderError("The SSO session associated with this profile is invalid. To refresh this SSO session run aws sso login with the corresponding profile.", {
          tryNextLink: h51,
          logger: X
        });
      }
    }
    if (new Date(F.expiresAt).getTime() - Date.now() <= 0) {
      throw new Bw.CredentialsProviderError("The SSO session associated with this profile has expired. To refresh this SSO session run aws sso login with the corresponding profile.", {
        tryNextLink: h51,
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
      Ay4();
      return _X2;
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
      throw new Bw.CredentialsProviderError(b, {
        tryNextLink: h51,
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
      throw new Bw.CredentialsProviderError("SSO returns an invalid temporary credential.", {
        tryNextLink: h51,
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
      SX2.setCredentialFeature(_, "CREDENTIALS_SSO", "s");
    } else {
      SX2.setCredentialFeature(_, "CREDENTIALS_SSO_LEGACY", "u");
    }
    return _;
  }, "resolveSSOCredentials");
  var bX2 = NL1((A, B) => {
    let {
      sso_start_url: Q,
      sso_account_id: Z,
      sso_region: G,
      sso_role_name: Y
    } = A;
    if (!Q || !Z || !G || !Y) {
      throw new Bw.CredentialsProviderError(`Profile is configured with invalid SSO credentials. Required parameters "sso_account_id", "sso_region", "sso_role_name", "sso_start_url". Got ${Object.keys(A).join(", ")}
Reference: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html`, {
        tryNextLink: false,
        logger: B
      });
    }
    return A;
  }, "validateSsoProfile");
  var Qy4 = NL1((A = {}) => async ({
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
    let J = wL1.getProfileName({
      profile: A.profile ?? B?.profile
    });
    if (!Q && !Z && !G && !Y && !I) {
      let F = (await wL1.parseKnownFiles(A))[J];
      if (!F) {
        throw new Bw.CredentialsProviderError(`Profile ${J} was not found.`, {
          logger: A.logger
        });
      }
      if (!vX2(F)) {
        throw new Bw.CredentialsProviderError(`Profile ${J} is not configured with SSO credentials.`, {
          logger: A.logger
        });
      }
      if (F?.sso_session) {
        let w = (await wL1.loadSsoSessionData(A))[F.sso_session];
        let L = ` configurations in profile ${J} and sso-session ${F.sso_session}`;
        if (G && G !== w.sso_region) {
          throw new Bw.CredentialsProviderError("Conflicting SSO region" + L, {
            tryNextLink: false,
            logger: A.logger
          });
        }
        if (Q && Q !== w.sso_start_url) {
          throw new Bw.CredentialsProviderError("Conflicting SSO start_url" + L, {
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
      } = bX2(F, A.logger);
      return jX2({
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
      throw new Bw.CredentialsProviderError("Incomplete configuration. The fromSSO() argument hash must include \"ssoStartUrl\", \"ssoAccountId\", \"ssoRegion\", \"ssoRoleName\"", {
        tryNextLink: false,
        logger: A.logger
      });
    } else {
      return jX2({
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