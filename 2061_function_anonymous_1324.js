(oP8, Rq2) => {
  var {
    create: bi4,
    defineProperty: V81,
    getOwnPropertyDescriptor: fi4,
    getOwnPropertyNames: hi4,
    getPrototypeOf: gi4
  } = Object;
  var ui4 = Object.prototype.hasOwnProperty;
  var JI = (A, B) => V81(A, "name", {
    value: B,
    configurable: true
  });
  var mi4 = (A, B) => {
    for (var Q in B) {
      V81(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Lq2 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of hi4(B)) {
        if (!ui4.call(A, G) && G !== Q) {
          V81(A, G, {
            get: () => B[G],
            enumerable: !(Z = fi4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var H_ = (A, B, Q) => {
    Q = A != null ? bi4(gi4(A)) : {};
    return Lq2(B || !A || !A.__esModule ? V81(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var di4 = A => Lq2(V81({}, "__esModule", {
    value: true
  }), A);
  var Mq2 = {};
  mi4(Mq2, {
    fromIni: () => An4
  });
  Rq2.exports = di4(Mq2);
  var KY0 = W7();
  var z_ = FU();
  var F81 = nB();
  var ci4 = JI((A, B, Q) => {
    let Z = {
      EcsContainer: JI(async G => {
        let {
          fromHttp: Y
        } = await Promise.resolve().then(() => H_(uL1()));
        let {
          fromContainerMetadata: I
        } = await Promise.resolve().then(() => H_(bI()));
        Q?.debug("@aws-sdk/credential-provider-ini - credential_source is EcsContainer");
        return async () => F81.chain(Y(G ?? {}), I(G))().then(VY0);
      }, "EcsContainer"),
      Ec2InstanceMetadata: JI(async G => {
        Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Ec2InstanceMetadata");
        let {
          fromInstanceMetadata: Y
        } = await Promise.resolve().then(() => H_(bI()));
        return async () => Y(G)().then(VY0);
      }, "Ec2InstanceMetadata"),
      Environment: JI(async G => {
        Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Environment");
        let {
          fromEnv: Y
        } = await Promise.resolve().then(() => H_(dL1()));
        return async () => Y(G)().then(VY0);
      }, "Environment")
    };
    if (A in Z) {
      return Z[A];
    } else {
      throw new F81.CredentialsProviderError(`Unsupported credential source in profile ${B}. Got ${A}, expected EcsContainer or Ec2InstanceMetadata or Environment.`, {
        logger: Q
      });
    }
  }, "resolveCredentialSource");
  var VY0 = JI(A => z_.setCredentialFeature(A, "CREDENTIALS_PROFILE_NAMED_PROVIDER", "p"), "setNamedProvider");
  var li4 = JI((A, {
    profile: B = "default",
    logger: Q
  } = {}) => {
    return Boolean(A) && typeof A === "object" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1 && ["undefined", "string"].indexOf(typeof A.external_id) > -1 && ["undefined", "string"].indexOf(typeof A.mfa_serial) > -1 && (pi4(A, {
      profile: B,
      logger: Q
    }) || ii4(A, {
      profile: B,
      logger: Q
    }));
  }, "isAssumeRoleProfile");
  var pi4 = JI((A, {
    profile: B,
    logger: Q
  }) => {
    let Z = typeof A.source_profile === "string" && typeof A.credential_source === "undefined";
    if (Z) {
      Q?.debug?.(`    ${B} isAssumeRoleWithSourceProfile source_profile=${A.source_profile}`);
    }
    return Z;
  }, "isAssumeRoleWithSourceProfile");
  var ii4 = JI((A, {
    profile: B,
    logger: Q
  }) => {
    let Z = typeof A.credential_source === "string" && typeof A.source_profile === "undefined";
    if (Z) {
      Q?.debug?.(`    ${B} isCredentialSourceProfile credential_source=${A.credential_source}`);
    }
    return Z;
  }, "isCredentialSourceProfile");
  var ni4 = JI(async (A, B, Q, Z = {}) => {
    Q.logger?.debug("@aws-sdk/credential-provider-ini - resolveAssumeRoleCredentials (STS)");
    let G = B[A];
    let {
      source_profile: Y,
      region: I
    } = G;
    if (!Q.roleAssumer) {
      let {
        getDefaultRoleAssumer: J
      } = await Promise.resolve().then(() => H_(wM1()));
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
      throw new F81.CredentialsProviderError(`Detected a cycle attempting to resolve credentials for profile ${KY0.getProfileName(Q)}. Profiles visited: ${Object.keys(Z).join(", ")}`, {
        logger: Q.logger
      });
    }
    Q.logger?.debug(`@aws-sdk/credential-provider-ini - finding credential resolver using ${Y ? `source_profile=[${Y}]` : `profile=[${A}]`}`);
    let W = Y ? Oq2(Y, B, Q, {
      ...Z,
      [Y]: true
    }, wq2(B[Y] ?? {})) : (await ci4(G.credential_source, A, Q.logger)(Q))();
    if (wq2(G)) {
      return W.then(J => z_.setCredentialFeature(J, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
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
          throw new F81.CredentialsProviderError(`Profile ${A} requires multi-factor authentication, but no MFA code callback was provided.`, {
            logger: Q.logger,
            tryNextLink: false
          });
        }
        J.SerialNumber = X;
        J.TokenCode = await Q.mfaCodeProvider(X);
      }
      let F = await W;
      return Q.roleAssumer(F, J).then(V => z_.setCredentialFeature(V, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
    }
  }, "resolveAssumeRoleCredentials");
  var wq2 = JI(A => {
    return !A.role_arn && !!A.credential_source;
  }, "isCredentialSourceWithoutRoleArn");
  var ai4 = JI(A => Boolean(A) && typeof A === "object" && typeof A.credential_process === "string", "isProcessProfile");
  var si4 = JI(async (A, B) => Promise.resolve().then(() => H_(NM1())).then(({
    fromProcess: Q
  }) => Q({
    ...A,
    profile: B
  })().then(Z => z_.setCredentialFeature(Z, "CREDENTIALS_PROFILE_PROCESS", "v"))), "resolveProcessCredentials");
  var ri4 = JI(async (A, B, Q = {}) => {
    let {
      fromSSO: Z
    } = await Promise.resolve().then(() => H_(fM1()));
    return Z({
      profile: A,
      logger: Q.logger,
      parentClientConfig: Q.parentClientConfig,
      clientConfig: Q.clientConfig
    })().then(G => {
      if (B.sso_session) {
        return z_.setCredentialFeature(G, "CREDENTIALS_PROFILE_SSO", "r");
      } else {
        return z_.setCredentialFeature(G, "CREDENTIALS_PROFILE_SSO_LEGACY", "t");
      }
    });
  }, "resolveSsoCredentials");
  var oi4 = JI(A => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile");
  var qq2 = JI(A => Boolean(A) && typeof A === "object" && typeof A.aws_access_key_id === "string" && typeof A.aws_secret_access_key === "string" && ["undefined", "string"].indexOf(typeof A.aws_session_token) > -1 && ["undefined", "string"].indexOf(typeof A.aws_account_id) > -1, "isStaticCredsProfile");
  var Nq2 = JI(async (A, B) => {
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
    return z_.setCredentialFeature(Q, "CREDENTIALS_PROFILE", "n");
  }, "resolveStaticCredentials");
  var ti4 = JI(A => Boolean(A) && typeof A === "object" && typeof A.web_identity_token_file === "string" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1, "isWebIdentityProfile");
  var ei4 = JI(async (A, B) => Promise.resolve().then(() => H_(X81())).then(({
    fromTokenFile: Q
  }) => Q({
    webIdentityTokenFile: A.web_identity_token_file,
    roleArn: A.role_arn,
    roleSessionName: A.role_session_name,
    roleAssumerWithWebIdentity: B.roleAssumerWithWebIdentity,
    logger: B.logger,
    parentClientConfig: B.parentClientConfig
  })().then(Z => z_.setCredentialFeature(Z, "CREDENTIALS_PROFILE_STS_WEB_ID_TOKEN", "q"))), "resolveWebIdentityCredentials");
  var Oq2 = JI(async (A, B, Q, Z = {}, G = false) => {
    let Y = B[A];
    if (Object.keys(Z).length > 0 && qq2(Y)) {
      return Nq2(Y, Q);
    }
    if (G || li4(Y, {
      profile: A,
      logger: Q.logger
    })) {
      return ni4(A, B, Q, Z);
    }
    if (qq2(Y)) {
      return Nq2(Y, Q);
    }
    if (ti4(Y)) {
      return ei4(Y, Q);
    }
    if (ai4(Y)) {
      return si4(Q, A);
    }
    if (oi4(Y)) {
      return await ri4(A, Y, Q);
    }
    throw new F81.CredentialsProviderError(`Could not resolve credentials using profile: [${A}] in configuration/credentials file(s).`, {
      logger: Q.logger
    });
  }, "resolveProfileData");
  var An4 = JI((A = {}) => async ({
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
    let Z = await KY0.parseKnownFiles(Q);
    return Oq2(KY0.getProfileName({
      profile: A.profile ?? B?.profile
    }), Z, Q);
  }, "fromIni");
}