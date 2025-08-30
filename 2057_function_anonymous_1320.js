(nP8, Hq2) => {
  var {
    defineProperty: vM1,
    getOwnPropertyDescriptor: Hi4,
    getOwnPropertyNames: Wq2
  } = Object;
  var zi4 = Object.prototype.hasOwnProperty;
  var bM1 = (A, B) => vM1(A, "name", {
    value: B,
    configurable: true
  });
  var Di4 = (A, B) => function Q() {
    if (A) {
      B = A[Wq2(A)[0]](A = 0);
    }
    return B;
  };
  var Jq2 = (A, B) => {
    for (var Q in B) {
      vM1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Ci4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Wq2(B)) {
        if (!zi4.call(A, G) && G !== Q) {
          vM1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Hi4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Ui4 = A => Ci4(vM1({}, "__esModule", {
    value: true
  }), A);
  var Xq2 = {};
  Jq2(Xq2, {
    GetRoleCredentialsCommand: () => WY0.GetRoleCredentialsCommand,
    SSOClient: () => WY0.SSOClient
  });
  var WY0;
  var Ei4 = Di4({
    "src/loadSso.ts"() {
      WY0 = c$2();
    }
  });
  var Fq2 = {};
  Jq2(Fq2, {
    fromSSO: () => wi4,
    isSsoProfile: () => Vq2,
    validateSsoProfile: () => Kq2
  });
  Hq2.exports = Ui4(Fq2);
  var Vq2 = bM1(A => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile");
  var Yq2 = FU();
  var $i4 = Gq2();
  var Qw = nB();
  var xM1 = W7();
  var J81 = false;
  var Iq2 = bM1(async ({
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
        let b = await $i4.fromSso({
          profile: J
        })();
        F = {
          accessToken: b.token,
          expiresAt: new Date(b.expiration).toISOString()
        };
      } catch (b) {
        throw new Qw.CredentialsProviderError(b.message, {
          tryNextLink: J81,
          logger: X
        });
      }
    } else {
      try {
        F = await xM1.getSSOTokenFromFile(A);
      } catch (b) {
        throw new Qw.CredentialsProviderError("The SSO session associated with this profile is invalid. To refresh this SSO session run aws sso login with the corresponding profile.", {
          tryNextLink: J81,
          logger: X
        });
      }
    }
    if (new Date(F.expiresAt).getTime() - Date.now() <= 0) {
      throw new Qw.CredentialsProviderError("The SSO session associated with this profile has expired. To refresh this SSO session run aws sso login with the corresponding profile.", {
        tryNextLink: J81,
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
      Ei4();
      return Xq2;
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
      throw new Qw.CredentialsProviderError(b, {
        tryNextLink: J81,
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
      throw new Qw.CredentialsProviderError("SSO returns an invalid temporary credential.", {
        tryNextLink: J81,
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
      Yq2.setCredentialFeature(_, "CREDENTIALS_SSO", "s");
    } else {
      Yq2.setCredentialFeature(_, "CREDENTIALS_SSO_LEGACY", "u");
    }
    return _;
  }, "resolveSSOCredentials");
  var Kq2 = bM1((A, B) => {
    let {
      sso_start_url: Q,
      sso_account_id: Z,
      sso_region: G,
      sso_role_name: Y
    } = A;
    if (!Q || !Z || !G || !Y) {
      throw new Qw.CredentialsProviderError(`Profile is configured with invalid SSO credentials. Required parameters "sso_account_id", "sso_region", "sso_role_name", "sso_start_url". Got ${Object.keys(A).join(", ")}
Reference: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html`, {
        tryNextLink: false,
        logger: B
      });
    }
    return A;
  }, "validateSsoProfile");
  var wi4 = bM1((A = {}) => async ({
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
    let J = xM1.getProfileName({
      profile: A.profile ?? B?.profile
    });
    if (!Q && !Z && !G && !Y && !I) {
      let F = (await xM1.parseKnownFiles(A))[J];
      if (!F) {
        throw new Qw.CredentialsProviderError(`Profile ${J} was not found.`, {
          logger: A.logger
        });
      }
      if (!Vq2(F)) {
        throw new Qw.CredentialsProviderError(`Profile ${J} is not configured with SSO credentials.`, {
          logger: A.logger
        });
      }
      if (F?.sso_session) {
        let w = (await xM1.loadSsoSessionData(A))[F.sso_session];
        let L = ` configurations in profile ${J} and sso-session ${F.sso_session}`;
        if (G && G !== w.sso_region) {
          throw new Qw.CredentialsProviderError("Conflicting SSO region" + L, {
            tryNextLink: false,
            logger: A.logger
          });
        }
        if (Q && Q !== w.sso_start_url) {
          throw new Qw.CredentialsProviderError("Conflicting SSO start_url" + L, {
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
      } = Kq2(F, A.logger);
      return Iq2({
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
      throw new Qw.CredentialsProviderError("Incomplete configuration. The fromSSO() argument hash must include \"ssoStartUrl\", \"ssoAccountId\", \"ssoRegion\", \"ssoRoleName\"", {
        tryNextLink: false,
        logger: A.logger
      });
    } else {
      return Iq2({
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