(IM8, t82) => {
  var {
    create: o$4,
    defineProperty: w51,
    getOwnPropertyDescriptor: t$4,
    getOwnPropertyNames: e$4,
    getPrototypeOf: Aw4
  } = Object;
  var Bw4 = Object.prototype.hasOwnProperty;
  var YI = (A, B) => w51(A, "name", {
    value: B,
    configurable: true
  });
  var Qw4 = (A, B) => {
    for (var Q in B) {
      w51(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var s82 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of e$4(B)) {
        if (!Bw4.call(A, G) && G !== Q) {
          w51(A, G, {
            get: () => B[G],
            enumerable: !(Z = t$4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var ak = (A, B, Q) => {
    Q = A != null ? o$4(Aw4(A)) : {};
    return s82(B || !A || !A.__esModule ? w51(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var Zw4 = A => s82(w51({}, "__esModule", {
    value: true
  }), A);
  var r82 = {};
  Qw4(r82, {
    fromIni: () => Dw4
  });
  t82.exports = Zw4(r82);
  var Z80 = W7();
  var sk = pC();
  var $51 = nB();
  var Gw4 = YI((A, B, Q) => {
    let Z = {
      EcsContainer: YI(async G => {
        let {
          fromHttp: Y
        } = await Promise.resolve().then(() => ak(d60()));
        let {
          fromContainerMetadata: I
        } = await Promise.resolve().then(() => ak(bI()));
        Q?.debug("@aws-sdk/credential-provider-ini - credential_source is EcsContainer");
        return async () => $51.chain(Y(G ?? {}), I(G))().then(Q80);
      }, "EcsContainer"),
      Ec2InstanceMetadata: YI(async G => {
        Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Ec2InstanceMetadata");
        let {
          fromInstanceMetadata: Y
        } = await Promise.resolve().then(() => ak(bI()));
        return async () => Y(G)().then(Q80);
      }, "Ec2InstanceMetadata"),
      Environment: YI(async G => {
        Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Environment");
        let {
          fromEnv: Y
        } = await Promise.resolve().then(() => ak(g60()));
        return async () => Y(G)().then(Q80);
      }, "Environment")
    };
    if (A in Z) {
      return Z[A];
    } else {
      throw new $51.CredentialsProviderError(`Unsupported credential source in profile ${B}. Got ${A}, expected EcsContainer or Ec2InstanceMetadata or Environment.`, {
        logger: Q
      });
    }
  }, "resolveCredentialSource");
  var Q80 = YI(A => sk.setCredentialFeature(A, "CREDENTIALS_PROFILE_NAMED_PROVIDER", "p"), "setNamedProvider");
  var Yw4 = YI((A, {
    profile: B = "default",
    logger: Q
  } = {}) => {
    return Boolean(A) && typeof A === "object" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1 && ["undefined", "string"].indexOf(typeof A.external_id) > -1 && ["undefined", "string"].indexOf(typeof A.mfa_serial) > -1 && (Iw4(A, {
      profile: B,
      logger: Q
    }) || Ww4(A, {
      profile: B,
      logger: Q
    }));
  }, "isAssumeRoleProfile");
  var Iw4 = YI((A, {
    profile: B,
    logger: Q
  }) => {
    let Z = typeof A.source_profile === "string" && typeof A.credential_source === "undefined";
    if (Z) {
      Q?.debug?.(`    ${B} isAssumeRoleWithSourceProfile source_profile=${A.source_profile}`);
    }
    return Z;
  }, "isAssumeRoleWithSourceProfile");
  var Ww4 = YI((A, {
    profile: B,
    logger: Q
  }) => {
    let Z = typeof A.credential_source === "string" && typeof A.source_profile === "undefined";
    if (Z) {
      Q?.debug?.(`    ${B} isCredentialSourceProfile credential_source=${A.credential_source}`);
    }
    return Z;
  }, "isCredentialSourceProfile");
  var Jw4 = YI(async (A, B, Q, Z = {}) => {
    Q.logger?.debug("@aws-sdk/credential-provider-ini - resolveAssumeRoleCredentials (STS)");
    let G = B[A];
    let {
      source_profile: Y,
      region: I
    } = G;
    if (!Q.roleAssumer) {
      let {
        getDefaultRoleAssumer: J
      } = await Promise.resolve().then(() => ak(a50()));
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
      throw new $51.CredentialsProviderError(`Detected a cycle attempting to resolve credentials for profile ${Z80.getProfileName(Q)}. Profiles visited: ${Object.keys(Z).join(", ")}`, {
        logger: Q.logger
      });
    }
    Q.logger?.debug(`@aws-sdk/credential-provider-ini - finding credential resolver using ${Y ? `source_profile=[${Y}]` : `profile=[${A}]`}`);
    let W = Y ? o82(Y, B, Q, {
      ...Z,
      [Y]: true
    }, i82(B[Y] ?? {})) : (await Gw4(G.credential_source, A, Q.logger)(Q))();
    if (i82(G)) {
      return W.then(J => sk.setCredentialFeature(J, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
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
          throw new $51.CredentialsProviderError(`Profile ${A} requires multi-factor authentication, but no MFA code callback was provided.`, {
            logger: Q.logger,
            tryNextLink: false
          });
        }
        J.SerialNumber = X;
        J.TokenCode = await Q.mfaCodeProvider(X);
      }
      let F = await W;
      return Q.roleAssumer(F, J).then(V => sk.setCredentialFeature(V, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
    }
  }, "resolveAssumeRoleCredentials");
  var i82 = YI(A => {
    return !A.role_arn && !!A.credential_source;
  }, "isCredentialSourceWithoutRoleArn");
  var Xw4 = YI(A => Boolean(A) && typeof A === "object" && typeof A.credential_process === "string", "isProcessProfile");
  var Fw4 = YI(async (A, B) => Promise.resolve().then(() => ak(o50())).then(({
    fromProcess: Q
  }) => Q({
    ...A,
    profile: B
  })().then(Z => sk.setCredentialFeature(Z, "CREDENTIALS_PROFILE_PROCESS", "v"))), "resolveProcessCredentials");
  var Vw4 = YI(async (A, B, Q = {}) => {
    let {
      fromSSO: Z
    } = await Promise.resolve().then(() => ak(J50()));
    return Z({
      profile: A,
      logger: Q.logger,
      parentClientConfig: Q.parentClientConfig,
      clientConfig: Q.clientConfig
    })().then(G => {
      if (B.sso_session) {
        return sk.setCredentialFeature(G, "CREDENTIALS_PROFILE_SSO", "r");
      } else {
        return sk.setCredentialFeature(G, "CREDENTIALS_PROFILE_SSO_LEGACY", "t");
      }
    });
  }, "resolveSsoCredentials");
  var Kw4 = YI(A => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile");
  var n82 = YI(A => Boolean(A) && typeof A === "object" && typeof A.aws_access_key_id === "string" && typeof A.aws_secret_access_key === "string" && ["undefined", "string"].indexOf(typeof A.aws_session_token) > -1 && ["undefined", "string"].indexOf(typeof A.aws_account_id) > -1, "isStaticCredsProfile");
  var a82 = YI(async (A, B) => {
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
    return sk.setCredentialFeature(Q, "CREDENTIALS_PROFILE", "n");
  }, "resolveStaticCredentials");
  var Hw4 = YI(A => Boolean(A) && typeof A === "object" && typeof A.web_identity_token_file === "string" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1, "isWebIdentityProfile");
  var zw4 = YI(async (A, B) => Promise.resolve().then(() => ak(B80())).then(({
    fromTokenFile: Q
  }) => Q({
    webIdentityTokenFile: A.web_identity_token_file,
    roleArn: A.role_arn,
    roleSessionName: A.role_session_name,
    roleAssumerWithWebIdentity: B.roleAssumerWithWebIdentity,
    logger: B.logger,
    parentClientConfig: B.parentClientConfig
  })().then(Z => sk.setCredentialFeature(Z, "CREDENTIALS_PROFILE_STS_WEB_ID_TOKEN", "q"))), "resolveWebIdentityCredentials");
  var o82 = YI(async (A, B, Q, Z = {}, G = false) => {
    let Y = B[A];
    if (Object.keys(Z).length > 0 && n82(Y)) {
      return a82(Y, Q);
    }
    if (G || Yw4(Y, {
      profile: A,
      logger: Q.logger
    })) {
      return Jw4(A, B, Q, Z);
    }
    if (n82(Y)) {
      return a82(Y, Q);
    }
    if (Hw4(Y)) {
      return zw4(Y, Q);
    }
    if (Xw4(Y)) {
      return Fw4(Q, A);
    }
    if (Kw4(Y)) {
      return await Vw4(A, Y, Q);
    }
    throw new $51.CredentialsProviderError(`Could not resolve credentials using profile: [${A}] in configuration/credentials file(s).`, {
      logger: Q.logger
    });
  }, "resolveProfileData");
  var Dw4 = YI((A = {}) => async ({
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
    let Z = await Z80.parseKnownFiles(Q);
    return o82(Z80.getProfileName({
      profile: A.profile ?? B?.profile
    }), Z, Q);
  }, "fromIni");
}