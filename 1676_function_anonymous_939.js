(vz8, iSA) => {
  var {
    create: bx9,
    defineProperty: B41,
    getOwnPropertyDescriptor: fx9,
    getOwnPropertyNames: hx9,
    getPrototypeOf: gx9
  } = Object;
  var ux9 = Object.prototype.hasOwnProperty;
  var AI = (A, B) => B41(A, "name", {
    value: B,
    configurable: true
  });
  var mx9 = (A, B) => {
    for (var Q in B) {
      B41(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var cSA = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of hx9(B)) {
        if (!ux9.call(A, G) && G !== Q) {
          B41(A, G, {
            get: () => B[G],
            enumerable: !(Z = fx9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Gk = (A, B, Q) => {
    Q = A != null ? bx9(gx9(A)) : {};
    return cSA(B || !A || !A.__esModule ? B41(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var dx9 = A => cSA(B41({}, "__esModule", {
    value: true
  }), A);
  var lSA = {};
  mx9(lSA, {
    fromIni: () => Av9
  });
  iSA.exports = dx9(lSA);
  var k00 = W7();
  var Yk = k$();
  var A41 = nB();
  var cx9 = AI((A, B, Q) => {
    let Z = {
      EcsContainer: AI(async G => {
        let {
          fromHttp: Y
        } = await Promise.resolve().then(() => Gk(H10()));
        let {
          fromContainerMetadata: I
        } = await Promise.resolve().then(() => Gk(bI()));
        Q?.debug("@aws-sdk/credential-provider-ini - credential_source is EcsContainer");
        return async () => A41.chain(Y(G ?? {}), I(G))().then(y00);
      }, "EcsContainer"),
      Ec2InstanceMetadata: AI(async G => {
        Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Ec2InstanceMetadata");
        let {
          fromInstanceMetadata: Y
        } = await Promise.resolve().then(() => Gk(bI()));
        return async () => Y(G)().then(y00);
      }, "Ec2InstanceMetadata"),
      Environment: AI(async G => {
        Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Environment");
        let {
          fromEnv: Y
        } = await Promise.resolve().then(() => Gk(Y10()));
        return async () => Y(G)().then(y00);
      }, "Environment")
    };
    if (A in Z) {
      return Z[A];
    } else {
      throw new A41.CredentialsProviderError(`Unsupported credential source in profile ${B}. Got ${A}, expected EcsContainer or Ec2InstanceMetadata or Environment.`, {
        logger: Q
      });
    }
  }, "resolveCredentialSource");
  var y00 = AI(A => Yk.setCredentialFeature(A, "CREDENTIALS_PROFILE_NAMED_PROVIDER", "p"), "setNamedProvider");
  var lx9 = AI((A, {
    profile: B = "default",
    logger: Q
  } = {}) => {
    return Boolean(A) && typeof A === "object" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1 && ["undefined", "string"].indexOf(typeof A.external_id) > -1 && ["undefined", "string"].indexOf(typeof A.mfa_serial) > -1 && (px9(A, {
      profile: B,
      logger: Q
    }) || ix9(A, {
      profile: B,
      logger: Q
    }));
  }, "isAssumeRoleProfile");
  var px9 = AI((A, {
    profile: B,
    logger: Q
  }) => {
    let Z = typeof A.source_profile === "string" && typeof A.credential_source === "undefined";
    if (Z) {
      Q?.debug?.(`    ${B} isAssumeRoleWithSourceProfile source_profile=${A.source_profile}`);
    }
    return Z;
  }, "isAssumeRoleWithSourceProfile");
  var ix9 = AI((A, {
    profile: B,
    logger: Q
  }) => {
    let Z = typeof A.credential_source === "string" && typeof A.source_profile === "undefined";
    if (Z) {
      Q?.debug?.(`    ${B} isCredentialSourceProfile credential_source=${A.credential_source}`);
    }
    return Z;
  }, "isCredentialSourceProfile");
  var nx9 = AI(async (A, B, Q, Z = {}) => {
    Q.logger?.debug("@aws-sdk/credential-provider-ini - resolveAssumeRoleCredentials (STS)");
    let G = B[A];
    let {
      source_profile: Y,
      region: I
    } = G;
    if (!Q.roleAssumer) {
      let {
        getDefaultRoleAssumer: J
      } = await Promise.resolve().then(() => Gk(L00()));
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
      throw new A41.CredentialsProviderError(`Detected a cycle attempting to resolve credentials for profile ${k00.getProfileName(Q)}. Profiles visited: ${Object.keys(Z).join(", ")}`, {
        logger: Q.logger
      });
    }
    Q.logger?.debug(`@aws-sdk/credential-provider-ini - finding credential resolver using ${Y ? `source_profile=[${Y}]` : `profile=[${A}]`}`);
    let W = Y ? pSA(Y, B, Q, {
      ...Z,
      [Y]: true
    }, uSA(B[Y] ?? {})) : (await cx9(G.credential_source, A, Q.logger)(Q))();
    if (uSA(G)) {
      return W.then(J => Yk.setCredentialFeature(J, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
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
          throw new A41.CredentialsProviderError(`Profile ${A} requires multi-factor authentication, but no MFA code callback was provided.`, {
            logger: Q.logger,
            tryNextLink: false
          });
        }
        J.SerialNumber = X;
        J.TokenCode = await Q.mfaCodeProvider(X);
      }
      let F = await W;
      return Q.roleAssumer(F, J).then(V => Yk.setCredentialFeature(V, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
    }
  }, "resolveAssumeRoleCredentials");
  var uSA = AI(A => {
    return !A.role_arn && !!A.credential_source;
  }, "isCredentialSourceWithoutRoleArn");
  var ax9 = AI(A => Boolean(A) && typeof A === "object" && typeof A.credential_process === "string", "isProcessProfile");
  var sx9 = AI(async (A, B) => Promise.resolve().then(() => Gk(R00())).then(({
    fromProcess: Q
  }) => Q({
    ...A,
    profile: B
  })().then(Z => Yk.setCredentialFeature(Z, "CREDENTIALS_PROFILE_PROCESS", "v"))), "resolveProcessCredentials");
  var rx9 = AI(async (A, B, Q = {}) => {
    let {
      fromSSO: Z
    } = await Promise.resolve().then(() => Gk(f10()));
    return Z({
      profile: A,
      logger: Q.logger,
      parentClientConfig: Q.parentClientConfig,
      clientConfig: Q.clientConfig
    })().then(G => {
      if (B.sso_session) {
        return Yk.setCredentialFeature(G, "CREDENTIALS_PROFILE_SSO", "r");
      } else {
        return Yk.setCredentialFeature(G, "CREDENTIALS_PROFILE_SSO_LEGACY", "t");
      }
    });
  }, "resolveSsoCredentials");
  var ox9 = AI(A => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile");
  var mSA = AI(A => Boolean(A) && typeof A === "object" && typeof A.aws_access_key_id === "string" && typeof A.aws_secret_access_key === "string" && ["undefined", "string"].indexOf(typeof A.aws_session_token) > -1 && ["undefined", "string"].indexOf(typeof A.aws_account_id) > -1, "isStaticCredsProfile");
  var dSA = AI(async (A, B) => {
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
    return Yk.setCredentialFeature(Q, "CREDENTIALS_PROFILE", "n");
  }, "resolveStaticCredentials");
  var tx9 = AI(A => Boolean(A) && typeof A === "object" && typeof A.web_identity_token_file === "string" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1, "isWebIdentityProfile");
  var ex9 = AI(async (A, B) => Promise.resolve().then(() => Gk(j00())).then(({
    fromTokenFile: Q
  }) => Q({
    webIdentityTokenFile: A.web_identity_token_file,
    roleArn: A.role_arn,
    roleSessionName: A.role_session_name,
    roleAssumerWithWebIdentity: B.roleAssumerWithWebIdentity,
    logger: B.logger,
    parentClientConfig: B.parentClientConfig
  })().then(Z => Yk.setCredentialFeature(Z, "CREDENTIALS_PROFILE_STS_WEB_ID_TOKEN", "q"))), "resolveWebIdentityCredentials");
  var pSA = AI(async (A, B, Q, Z = {}, G = false) => {
    let Y = B[A];
    if (Object.keys(Z).length > 0 && mSA(Y)) {
      return dSA(Y, Q);
    }
    if (G || lx9(Y, {
      profile: A,
      logger: Q.logger
    })) {
      return nx9(A, B, Q, Z);
    }
    if (mSA(Y)) {
      return dSA(Y, Q);
    }
    if (tx9(Y)) {
      return ex9(Y, Q);
    }
    if (ax9(Y)) {
      return sx9(Q, A);
    }
    if (ox9(Y)) {
      return await rx9(A, Y, Q);
    }
    throw new A41.CredentialsProviderError(`Could not resolve credentials using profile: [${A}] in configuration/credentials file(s).`, {
      logger: Q.logger
    });
  }, "resolveProfileData");
  var Av9 = AI((A = {}) => async ({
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
    let Z = await k00.parseKnownFiles(Q);
    return pSA(k00.getProfileName({
      profile: A.profile ?? B?.profile
    }), Z, Q);
  }, "fromIni");
}