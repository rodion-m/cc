(LP8, xE2) => {
  var {
    defineProperty: qM1,
    getOwnPropertyDescriptor: zc4,
    getOwnPropertyNames: Dc4
  } = Object;
  var Cc4 = Object.prototype.hasOwnProperty;
  var lG0 = (A, B) => qM1(A, "name", {
    value: B,
    configurable: true
  });
  var Uc4 = (A, B) => {
    for (var Q in B) {
      qM1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Ec4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Dc4(B)) {
        if (!Cc4.call(A, G) && G !== Q) {
          qM1(A, G, {
            get: () => B[G],
            enumerable: !(Z = zc4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var $c4 = A => Ec4(qM1({}, "__esModule", {
    value: true
  }), A);
  var _E2 = {};
  Uc4(_E2, {
    fromProcess: () => Oc4
  });
  xE2.exports = $c4(_E2);
  var kE2 = W7();
  var cG0 = nB();
  var wc4 = X1("child_process");
  var qc4 = X1("util");
  var Nc4 = FU();
  var Lc4 = lG0((A, B, Q) => {
    if (B.Version !== 1) {
      throw Error(`Profile ${A} credential_process did not return Version 1.`);
    }
    if (B.AccessKeyId === undefined || B.SecretAccessKey === undefined) {
      throw Error(`Profile ${A} credential_process returned invalid credentials.`);
    }
    if (B.Expiration) {
      let Y = new Date();
      if (new Date(B.Expiration) < Y) {
        throw Error(`Profile ${A} credential_process returned expired credentials.`);
      }
    }
    let Z = B.AccountId;
    if (!Z && Q?.[A]?.aws_account_id) {
      Z = Q[A].aws_account_id;
    }
    let G = {
      accessKeyId: B.AccessKeyId,
      secretAccessKey: B.SecretAccessKey,
      ...(B.SessionToken && {
        sessionToken: B.SessionToken
      }),
      ...(B.Expiration && {
        expiration: new Date(B.Expiration)
      }),
      ...(B.CredentialScope && {
        credentialScope: B.CredentialScope
      }),
      ...(Z && {
        accountId: Z
      })
    };
    Nc4.setCredentialFeature(G, "CREDENTIALS_PROCESS", "w");
    return G;
  }, "getValidatedProcessCredentials");
  var Mc4 = lG0(async (A, B, Q) => {
    let Z = B[A];
    if (B[A]) {
      let G = Z.credential_process;
      if (G !== undefined) {
        let Y = qc4.promisify(wc4.exec);
        try {
          let {
            stdout: I
          } = await Y(G);
          let W;
          try {
            W = JSON.parse(I.trim());
          } catch {
            throw Error(`Profile ${A} credential_process returned invalid JSON.`);
          }
          return Lc4(A, W, B);
        } catch (I) {
          throw new cG0.CredentialsProviderError(I.message, {
            logger: Q
          });
        }
      } else {
        throw new cG0.CredentialsProviderError(`Profile ${A} did not contain credential_process.`, {
          logger: Q
        });
      }
    } else {
      throw new cG0.CredentialsProviderError(`Profile ${A} could not be found in shared credentials file.`, {
        logger: Q
      });
    }
  }, "resolveProcessCredentials");
  var Oc4 = lG0((A = {}) => async ({
    callerClientConfig: B
  } = {}) => {
    A.logger?.debug("@aws-sdk/credential-provider-process - fromProcess");
    let Q = await kE2.parseKnownFiles(A);
    return Mc4(kE2.getProfileName({
      profile: A.profile ?? B?.profile
    }), Q, A.logger);
  }, "fromProcess");
}