(KE8, RlA) => {
  var {
    defineProperty: L$1,
    getOwnPropertyDescriptor: GA4,
    getOwnPropertyNames: wlA
  } = Object;
  var YA4 = Object.prototype.hasOwnProperty;
  var M$1 = (A, B) => L$1(A, "name", {
    value: B,
    configurable: true
  });
  var IA4 = (A, B) => function Q() {
    if (A) {
      B = A[wlA(A)[0]](A = 0);
    }
    return B;
  };
  var qlA = (A, B) => {
    for (var Q in B) {
      L$1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var WA4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of wlA(B)) {
        if (!YA4.call(A, G) && G !== Q) {
          L$1(A, G, {
            get: () => B[G],
            enumerable: !(Z = GA4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var JA4 = A => WA4(L$1({}, "__esModule", {
    value: true
  }), A);
  var NlA = {};
  qlA(NlA, {
    GetRoleCredentialsCommand: () => UB0.GetRoleCredentialsCommand,
    SSOClient: () => UB0.SSOClient
  });
  var UB0;
  var XA4 = IA4({
    "src/loadSso.ts"() {
      UB0 = cmA();
    }
  });
  var LlA = {};
  qlA(LlA, {
    fromSSO: () => VA4,
    isSsoProfile: () => MlA,
    validateSsoProfile: () => OlA
  });
  RlA.exports = JA4(LlA);
  var MlA = M$1(A => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile");
  var ElA = uN();
  var FA4 = UlA();
  var d$ = nB();
  var N$1 = W7();
  var b41 = false;
  var $lA = M$1(async ({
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
        let b = await FA4.fromSso({
          profile: J
        })();
        F = {
          accessToken: b.token,
          expiresAt: new Date(b.expiration).toISOString()
        };
      } catch (b) {
        throw new d$.CredentialsProviderError(b.message, {
          tryNextLink: b41,
          logger: X
        });
      }
    } else {
      try {
        F = await N$1.getSSOTokenFromFile(A);
      } catch (b) {
        throw new d$.CredentialsProviderError("The SSO session associated with this profile is invalid. To refresh this SSO session run aws sso login with the corresponding profile.", {
          tryNextLink: b41,
          logger: X
        });
      }
    }
    if (new Date(F.expiresAt).getTime() - Date.now() <= 0) {
      throw new d$.CredentialsProviderError("The SSO session associated with this profile has expired. To refresh this SSO session run aws sso login with the corresponding profile.", {
        tryNextLink: b41,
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
      XA4();
      return NlA;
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
      throw new d$.CredentialsProviderError(b, {
        tryNextLink: b41,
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
      throw new d$.CredentialsProviderError("SSO returns an invalid temporary credential.", {
        tryNextLink: b41,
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
      ElA.setCredentialFeature(_, "CREDENTIALS_SSO", "s");
    } else {
      ElA.setCredentialFeature(_, "CREDENTIALS_SSO_LEGACY", "u");
    }
    return _;
  }, "resolveSSOCredentials");
  var OlA = M$1((A, B) => {
    let {
      sso_start_url: Q,
      sso_account_id: Z,
      sso_region: G,
      sso_role_name: Y
    } = A;
    if (!Q || !Z || !G || !Y) {
      throw new d$.CredentialsProviderError(`Profile is configured with invalid SSO credentials. Required parameters "sso_account_id", "sso_region", "sso_role_name", "sso_start_url". Got ${Object.keys(A).join(", ")}
Reference: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html`, {
        tryNextLink: false,
        logger: B
      });
    }
    return A;
  }, "validateSsoProfile");
  var VA4 = M$1((A = {}) => async ({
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
    let J = N$1.getProfileName({
      profile: A.profile ?? B?.profile
    });
    if (!Q && !Z && !G && !Y && !I) {
      let F = (await N$1.parseKnownFiles(A))[J];
      if (!F) {
        throw new d$.CredentialsProviderError(`Profile ${J} was not found.`, {
          logger: A.logger
        });
      }
      if (!MlA(F)) {
        throw new d$.CredentialsProviderError(`Profile ${J} is not configured with SSO credentials.`, {
          logger: A.logger
        });
      }
      if (F?.sso_session) {
        let w = (await N$1.loadSsoSessionData(A))[F.sso_session];
        let L = ` configurations in profile ${J} and sso-session ${F.sso_session}`;
        if (G && G !== w.sso_region) {
          throw new d$.CredentialsProviderError("Conflicting SSO region" + L, {
            tryNextLink: false,
            logger: A.logger
          });
        }
        if (Q && Q !== w.sso_start_url) {
          throw new d$.CredentialsProviderError("Conflicting SSO start_url" + L, {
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
      } = OlA(F, A.logger);
      return $lA({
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
      throw new d$.CredentialsProviderError("Incomplete configuration. The fromSSO() argument hash must include \"ssoStartUrl\", \"ssoAccountId\", \"ssoRegion\", \"ssoRoleName\"", {
        tryNextLink: false,
        logger: A.logger
      });
    } else {
      return $lA({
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