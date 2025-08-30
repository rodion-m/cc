(NR8, vV2) => {
  var {
    create: M_4,
    defineProperty: d51,
    getOwnPropertyDescriptor: O_4,
    getOwnPropertyNames: R_4,
    getPrototypeOf: T_4
  } = Object;
  var P_4 = Object.prototype.hasOwnProperty;
  var II = (A, B) => d51(A, "name", {
    value: B,
    configurable: true
  });
  var S_4 = (A, B) => {
    for (var Q in B) {
      d51(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var kV2 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of R_4(B)) {
        if (!P_4.call(A, G) && G !== Q) {
          d51(A, G, {
            get: () => B[G],
            enumerable: !(Z = O_4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Y_ = (A, B, Q) => {
    Q = A != null ? M_4(T_4(A)) : {};
    return kV2(B || !A || !A.__esModule ? d51(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var j_4 = A => kV2(d51({}, "__esModule", {
    value: true
  }), A);
  var _V2 = {};
  S_4(_V2, {
    fromIni: () => d_4
  });
  vV2.exports = j_4(_V2);
  var QZ0 = W7();
  var I_ = Aw();
  var m51 = nB();
  var y_4 = II((A, B, Q) => {
    let Z = {
      EcsContainer: II(async G => {
        let {
          fromHttp: Y
        } = await Promise.resolve().then(() => Y_(m70()));
        let {
          fromContainerMetadata: I
        } = await Promise.resolve().then(() => Y_(bI()));
        Q?.debug("@aws-sdk/credential-provider-ini - credential_source is EcsContainer");
        return async () => m51.chain(Y(G ?? {}), I(G))().then(BZ0);
      }, "EcsContainer"),
      Ec2InstanceMetadata: II(async G => {
        Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Ec2InstanceMetadata");
        let {
          fromInstanceMetadata: Y
        } = await Promise.resolve().then(() => Y_(bI()));
        return async () => Y(G)().then(BZ0);
      }, "Ec2InstanceMetadata"),
      Environment: II(async G => {
        Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Environment");
        let {
          fromEnv: Y
        } = await Promise.resolve().then(() => Y_(h70()));
        return async () => Y(G)().then(BZ0);
      }, "Environment")
    };
    if (A in Z) {
      return Z[A];
    } else {
      throw new m51.CredentialsProviderError(`Unsupported credential source in profile ${B}. Got ${A}, expected EcsContainer or Ec2InstanceMetadata or Environment.`, {
        logger: Q
      });
    }
  }, "resolveCredentialSource");
  var BZ0 = II(A => I_.setCredentialFeature(A, "CREDENTIALS_PROFILE_NAMED_PROVIDER", "p"), "setNamedProvider");
  var k_4 = II((A, {
    profile: B = "default",
    logger: Q
  } = {}) => {
    return Boolean(A) && typeof A === "object" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1 && ["undefined", "string"].indexOf(typeof A.external_id) > -1 && ["undefined", "string"].indexOf(typeof A.mfa_serial) > -1 && (__4(A, {
      profile: B,
      logger: Q
    }) || x_4(A, {
      profile: B,
      logger: Q
    }));
  }, "isAssumeRoleProfile");
  var __4 = II((A, {
    profile: B,
    logger: Q
  }) => {
    let Z = typeof A.source_profile === "string" && typeof A.credential_source === "undefined";
    if (Z) {
      Q?.debug?.(`    ${B} isAssumeRoleWithSourceProfile source_profile=${A.source_profile}`);
    }
    return Z;
  }, "isAssumeRoleWithSourceProfile");
  var x_4 = II((A, {
    profile: B,
    logger: Q
  }) => {
    let Z = typeof A.credential_source === "string" && typeof A.source_profile === "undefined";
    if (Z) {
      Q?.debug?.(`    ${B} isCredentialSourceProfile credential_source=${A.credential_source}`);
    }
    return Z;
  }, "isCredentialSourceProfile");
  var v_4 = II(async (A, B, Q, Z = {}) => {
    Q.logger?.debug("@aws-sdk/credential-provider-ini - resolveAssumeRoleCredentials (STS)");
    let G = B[A];
    let {
      source_profile: Y,
      region: I
    } = G;
    if (!Q.roleAssumer) {
      let {
        getDefaultRoleAssumer: J
      } = await Promise.resolve().then(() => Y_(n30()));
      Q.roleAssumer = J({
        ...Q.clientConfig,
        credentialProviderLogger: Q.logger,
        parentClientConfig: {
          ...Q?.parentClientConfig,
          region: I ?? Q?.parentClientConfig?.region
        }
      }, Q.clientPlugins);
    }
    if (Y && Y in Z) {
      throw new m51.CredentialsProviderError(`Detected a cycle attempting to resolve credentials for profile ${QZ0.getProfileName(Q)}. Profiles visited: ${Object.keys(Z).join(", ")}`, {
        logger: Q.logger
      });
    }
    Q.logger?.debug(`@aws-sdk/credential-provider-ini - finding credential resolver using ${Y ? `source_profile=[${Y}]` : `profile=[${A}]`}`);
    let W = Y ? xV2(Y, B, Q, {
      ...Z,
      [Y]: true
    }, SV2(B[Y] ?? {})) : (await y_4(G.credential_source, A, Q.logger)(Q))();
    if (SV2(G)) {
      return W.then(J => I_.setCredentialFeature(J, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
    } else {
      let J = {
        RoleArn: G.role_arn,
        RoleSessionName: G.role_session_name || `aws-sdk-js-${Date.now()}`,
        ExternalId: G.external_id,
        DurationSeconds: parseInt(G.duration_seconds || "3600", 10)
      };
      let {
        mfa_serial: X
      } = G;
      if (X) {
        if (!Q.mfaCodeProvider) {
          throw new m51.CredentialsProviderError(`Profile ${A} requires multi-factor authentication, but no MFA code callback was provided.`, {
            logger: Q.logger,
            tryNextLink: false
          });
        }
        J.SerialNumber = X;
        J.TokenCode = await Q.mfaCodeProvider(X);
      }
      let F = await W;
      return Q.roleAssumer(F, J).then(V => I_.setCredentialFeature(V, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
    }
  }, "resolveAssumeRoleCredentials");
  var SV2 = II(A => {
    return !A.role_arn && !!A.credential_source;
  }, "isCredentialSourceWithoutRoleArn");
  var b_4 = II(A => Boolean(A) && typeof A === "object" && typeof A.credential_process === "string", "isProcessProfile");
  var f_4 = II(async (A, B) => Promise.resolve().then(() => Y_(r30())).then(({
    fromProcess: Q
  }) => Q({
    ...A,
    profile: B
  })().then(Z => I_.setCredentialFeature(Z, "CREDENTIALS_PROFILE_PROCESS", "v"))), "resolveProcessCredentials");
  var h_4 = II(async (A, B, Q = {}) => {
    let {
      fromSSO: Z
    } = await Promise.resolve().then(() => Y_(W30()));
    return Z({
      profile: A,
      logger: Q.logger,
      parentClientConfig: Q.parentClientConfig,
      clientConfig: Q.clientConfig
    })().then(G => {
      if (B.sso_session) {
        return I_.setCredentialFeature(G, "CREDENTIALS_PROFILE_SSO", "r");
      } else {
        return I_.setCredentialFeature(G, "CREDENTIALS_PROFILE_SSO_LEGACY", "t");
      }
    });
  }, "resolveSsoCredentials");
  var g_4 = II(A => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile");
  var jV2 = II(A => Boolean(A) && typeof A === "object" && typeof A.aws_access_key_id === "string" && typeof A.aws_secret_access_key === "string" && ["undefined", "string"].indexOf(typeof A.aws_session_token) > -1 && ["undefined", "string"].indexOf(typeof A.aws_account_id) > -1, "isStaticCredsProfile");
  var yV2 = II(async (A, B) => {
    B?.logger?.debug("@aws-sdk/credential-provider-ini - resolveStaticCredentials");
    let Q = {
      accessKeyId: A.aws_access_key_id,
      secretAccessKey: A.aws_secret_access_key,
      sessionToken: A.aws_session_token,
      ...(A.aws_credential_scope && {
        credentialScope: A.aws_credential_scope
      }),
      ...(A.aws_account_id && {
        accountId: A.aws_account_id
      })
    };
    return I_.setCredentialFeature(Q, "CREDENTIALS_PROFILE", "n");
  }, "resolveStaticCredentials");
  var u_4 = II(A => Boolean(A) && typeof A === "object" && typeof A.web_identity_token_file === "string" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1, "isWebIdentityProfile");
  var m_4 = II(async (A, B) => Promise.resolve().then(() => Y_(AZ0())).then(({
    fromTokenFile: Q
  }) => Q({
    webIdentityTokenFile: A.web_identity_token_file,
    roleArn: A.role_arn,
    roleSessionName: A.role_session_name,
    roleAssumerWithWebIdentity: B.roleAssumerWithWebIdentity,
    logger: B.logger,
    parentClientConfig: B.parentClientConfig
  })().then(Z => I_.setCredentialFeature(Z, "CREDENTIALS_PROFILE_STS_WEB_ID_TOKEN", "q"))), "resolveWebIdentityCredentials");
  var xV2 = II(async (A, B, Q, Z = {}, G = false) => {
    let Y = B[A];
    if (Object.keys(Z).length > 0 && jV2(Y)) {
      return yV2(Y, Q);
    }
    if (G || k_4(Y, {
      profile: A,
      logger: Q.logger
    })) {
      return v_4(A, B, Q, Z);
    }
    if (jV2(Y)) {
      return yV2(Y, Q);
    }
    if (u_4(Y)) {
      return m_4(Y, Q);
    }
    if (b_4(Y)) {
      return f_4(Q, A);
    }
    if (g_4(Y)) {
      return await h_4(A, Y, Q);
    }
    throw new m51.CredentialsProviderError(`Could not resolve credentials using profile: [${A}] in configuration/credentials file(s).`, {
      logger: Q.logger
    });
  }, "resolveProfileData");
  var d_4 = II((A = {}) => async ({
    callerClientConfig: B
  } = {}) => {
    let Q = {
      ...A,
      parentClientConfig: {
        ...B,
        ...A.parentClientConfig
      }
    };
    Q.logger?.debug("@aws-sdk/credential-provider-ini - fromIni");
    let Z = await QZ0.parseKnownFiles(Q);
    return xV2(QZ0.getProfileName({
      profile: A.profile ?? B?.profile
    }), Z, Q);
  }, "fromIni");
}