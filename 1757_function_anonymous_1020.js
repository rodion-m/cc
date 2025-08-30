(TE8, KiA) => {
  var {
    defineProperty: T$1,
    getOwnPropertyDescriptor: IB4,
    getOwnPropertyNames: WB4
  } = Object;
  var JB4 = Object.prototype.hasOwnProperty;
  var YQ0 = (A, B) => T$1(A, "name", {
    value: B,
    configurable: true
  });
  var XB4 = (A, B) => {
    for (var Q in B) {
      T$1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var FB4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of WB4(B)) {
        if (!JB4.call(A, G) && G !== Q) {
          T$1(A, G, {
            get: () => B[G],
            enumerable: !(Z = IB4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var VB4 = A => FB4(T$1({}, "__esModule", {
    value: true
  }), A);
  var ViA = {};
  XB4(ViA, {
    fromProcess: () => UB4
  });
  KiA.exports = VB4(ViA);
  var FiA = W7();
  var GQ0 = nB();
  var KB4 = X1("child_process");
  var HB4 = X1("util");
  var zB4 = uN();
  var DB4 = YQ0((A, B, Q) => {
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
    zB4.setCredentialFeature(G, "CREDENTIALS_PROCESS", "w");
    return G;
  }, "getValidatedProcessCredentials");
  var CB4 = YQ0(async (A, B, Q) => {
    let Z = B[A];
    if (B[A]) {
      let G = Z.credential_process;
      if (G !== undefined) {
        let Y = HB4.promisify(KB4.exec);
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
          return DB4(A, W, B);
        } catch (I) {
          throw new GQ0.CredentialsProviderError(I.message, {
            logger: Q
          });
        }
      } else {
        throw new GQ0.CredentialsProviderError(`Profile ${A} did not contain credential_process.`, {
          logger: Q
        });
      }
    } else {
      throw new GQ0.CredentialsProviderError(`Profile ${A} could not be found in shared credentials file.`, {
        logger: Q
      });
    }
  }, "resolveProcessCredentials");
  var UB4 = YQ0((A = {}) => async ({
    callerClientConfig: B
  } = {}) => {
    A.logger?.debug("@aws-sdk/credential-provider-process - fromProcess");
    let Q = await FiA.parseKnownFiles(A);
    return CB4(FiA.getProfileName({
      profile: A.profile ?? B?.profile
    }), Q, A.logger);
  }, "fromProcess");
}