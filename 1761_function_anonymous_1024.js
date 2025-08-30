(yE8, OiA) => {
  var {
    create: _B4,
    defineProperty: u41,
    getOwnPropertyDescriptor: xB4,
    getOwnPropertyNames: vB4,
    getPrototypeOf: bB4
  } = Object;
  var fB4 = Object.prototype.hasOwnProperty;
  var BI = (A, B) => u41(A, "name", {
    value: B,
    configurable: true
  });
  var hB4 = (A, B) => {
    for (var Q in B) {
      u41(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var NiA = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of vB4(B)) {
        if (!fB4.call(A, G) && G !== Q) {
          u41(A, G, {
            get: () => B[G],
            enumerable: !(Z = xB4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Ek = (A, B, Q) => {
    Q = A != null ? _B4(bB4(A)) : {};
    return NiA(B || !A || !A.__esModule ? u41(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var gB4 = A => NiA(u41({}, "__esModule", {
    value: true
  }), A);
  var LiA = {};
  hB4(LiA, {
    fromIni: () => oB4
  });
  OiA.exports = gB4(LiA);
  var KQ0 = W7();
  var $k = uN();
  var g41 = nB();
  var uB4 = BI((A, B, Q) => {
    let Z = {
      EcsContainer: BI(async G => {
        let {
          fromHttp: Y
        } = await Promise.resolve().then(() => Ek(uA0()));
        let {
          fromContainerMetadata: I
        } = await Promise.resolve().then(() => Ek(bI()));
        Q?.debug("@aws-sdk/credential-provider-ini - credential_source is EcsContainer");
        return async () => g41.chain(Y(G ?? {}), I(G))().then(VQ0);
      }, "EcsContainer"),
      Ec2InstanceMetadata: BI(async G => {
        Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Ec2InstanceMetadata");
        let {
          fromInstanceMetadata: Y
        } = await Promise.resolve().then(() => Ek(bI()));
        return async () => Y(G)().then(VQ0);
      }, "Ec2InstanceMetadata"),
      Environment: BI(async G => {
        Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Environment");
        let {
          fromEnv: Y
        } = await Promise.resolve().then(() => Ek(LA0()));
        return async () => Y(G)().then(VQ0);
      }, "Environment")
    };
    if (A in Z) {
      return Z[A];
    } else {
      throw new g41.CredentialsProviderError(`Unsupported credential source in profile ${B}. Got ${A}, expected EcsContainer or Ec2InstanceMetadata or Environment.`, {
        logger: Q
      });
    }
  }, "resolveCredentialSource");
  var VQ0 = BI(A => $k.setCredentialFeature(A, "CREDENTIALS_PROFILE_NAMED_PROVIDER", "p"), "setNamedProvider");
  var mB4 = BI((A, {
    profile: B = "default",
    logger: Q
  } = {}) => {
    return Boolean(A) && typeof A === "object" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1 && ["undefined", "string"].indexOf(typeof A.external_id) > -1 && ["undefined", "string"].indexOf(typeof A.mfa_serial) > -1 && (dB4(A, {
      profile: B,
      logger: Q
    }) || cB4(A, {
      profile: B,
      logger: Q
    }));
  }, "isAssumeRoleProfile");
  var dB4 = BI((A, {
    profile: B,
    logger: Q
  }) => {
    let Z = typeof A.source_profile === "string" && typeof A.credential_source === "undefined";
    if (Z) {
      Q?.debug?.(`    ${B} isAssumeRoleWithSourceProfile source_profile=${A.source_profile}`);
    }
    return Z;
  }, "isAssumeRoleWithSourceProfile");
  var cB4 = BI((A, {
    profile: B,
    logger: Q
  }) => {
    let Z = typeof A.credential_source === "string" && typeof A.source_profile === "undefined";
    if (Z) {
      Q?.debug?.(`    ${B} isCredentialSourceProfile credential_source=${A.credential_source}`);
    }
    return Z;
  }, "isCredentialSourceProfile");
  var lB4 = BI(async (A, B, Q, Z = {}) => {
    Q.logger?.debug("@aws-sdk/credential-provider-ini - resolveAssumeRoleCredentials (STS)");
    let G = B[A];
    let {
      source_profile: Y,
      region: I
    } = G;
    if (!Q.roleAssumer) {
      let {
        getDefaultRoleAssumer: J
      } = await Promise.resolve().then(() => Ek(ZQ0()));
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
      throw new g41.CredentialsProviderError(`Detected a cycle attempting to resolve credentials for profile ${KQ0.getProfileName(Q)}. Profiles visited: ${Object.keys(Z).join(", ")}`, {
        logger: Q.logger
      });
    }
    Q.logger?.debug(`@aws-sdk/credential-provider-ini - finding credential resolver using ${Y ? `source_profile=[${Y}]` : `profile=[${A}]`}`);
    let W = Y ? MiA(Y, B, Q, {
      ...Z,
      [Y]: true
    }, $iA(B[Y] ?? {})) : (await uB4(G.credential_source, A, Q.logger)(Q))();
    if ($iA(G)) {
      return W.then(J => $k.setCredentialFeature(J, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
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
          throw new g41.CredentialsProviderError(`Profile ${A} requires multi-factor authentication, but no MFA code callback was provided.`, {
            logger: Q.logger,
            tryNextLink: false
          });
        }
        J.SerialNumber = X;
        J.TokenCode = await Q.mfaCodeProvider(X);
      }
      let F = await W;
      return Q.roleAssumer(F, J).then(V => $k.setCredentialFeature(V, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
    }
  }, "resolveAssumeRoleCredentials");
  var $iA = BI(A => {
    return !A.role_arn && !!A.credential_source;
  }, "isCredentialSourceWithoutRoleArn");
  var pB4 = BI(A => Boolean(A) && typeof A === "object" && typeof A.credential_process === "string", "isProcessProfile");
  var iB4 = BI(async (A, B) => Promise.resolve().then(() => Ek(IQ0())).then(({
    fromProcess: Q
  }) => Q({
    ...A,
    profile: B
  })().then(Z => $k.setCredentialFeature(Z, "CREDENTIALS_PROFILE_PROCESS", "v"))), "resolveProcessCredentials");
  var nB4 = BI(async (A, B, Q = {}) => {
    let {
      fromSSO: Z
    } = await Promise.resolve().then(() => Ek(EB0()));
    return Z({
      profile: A,
      logger: Q.logger,
      parentClientConfig: Q.parentClientConfig,
      clientConfig: Q.clientConfig
    })().then(G => {
      if (B.sso_session) {
        return $k.setCredentialFeature(G, "CREDENTIALS_PROFILE_SSO", "r");
      } else {
        return $k.setCredentialFeature(G, "CREDENTIALS_PROFILE_SSO_LEGACY", "t");
      }
    });
  }, "resolveSsoCredentials");
  var aB4 = BI(A => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile");
  var wiA = BI(A => Boolean(A) && typeof A === "object" && typeof A.aws_access_key_id === "string" && typeof A.aws_secret_access_key === "string" && ["undefined", "string"].indexOf(typeof A.aws_session_token) > -1 && ["undefined", "string"].indexOf(typeof A.aws_account_id) > -1, "isStaticCredsProfile");
  var qiA = BI(async (A, B) => {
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
    return $k.setCredentialFeature(Q, "CREDENTIALS_PROFILE", "n");
  }, "resolveStaticCredentials");
  var sB4 = BI(A => Boolean(A) && typeof A === "object" && typeof A.web_identity_token_file === "string" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1, "isWebIdentityProfile");
  var rB4 = BI(async (A, B) => Promise.resolve().then(() => Ek(FQ0())).then(({
    fromTokenFile: Q
  }) => Q({
    webIdentityTokenFile: A.web_identity_token_file,
    roleArn: A.role_arn,
    roleSessionName: A.role_session_name,
    roleAssumerWithWebIdentity: B.roleAssumerWithWebIdentity,
    logger: B.logger,
    parentClientConfig: B.parentClientConfig
  })().then(Z => $k.setCredentialFeature(Z, "CREDENTIALS_PROFILE_STS_WEB_ID_TOKEN", "q"))), "resolveWebIdentityCredentials");
  var MiA = BI(async (A, B, Q, Z = {}, G = false) => {
    let Y = B[A];
    if (Object.keys(Z).length > 0 && wiA(Y)) {
      return qiA(Y, Q);
    }
    if (G || mB4(Y, {
      profile: A,
      logger: Q.logger
    })) {
      return lB4(A, B, Q, Z);
    }
    if (wiA(Y)) {
      return qiA(Y, Q);
    }
    if (sB4(Y)) {
      return rB4(Y, Q);
    }
    if (pB4(Y)) {
      return iB4(Q, A);
    }
    if (aB4(Y)) {
      return await nB4(A, Y, Q);
    }
    throw new g41.CredentialsProviderError(`Could not resolve credentials using profile: [${A}] in configuration/credentials file(s).`, {
      logger: Q.logger
    });
  }, "resolveProfileData");
  var oB4 = BI((A = {}) => async ({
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
    let Z = await KQ0.parseKnownFiles(Q);
    return MiA(KQ0.getProfileName({
      profile: A.profile ?? B?.profile
    }), Z, Q);
  }, "fromIni");
}