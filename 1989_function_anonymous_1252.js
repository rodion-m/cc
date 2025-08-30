(ER8, NV2) => {
  var {
    defineProperty: OL1,
    getOwnPropertyDescriptor: ok4,
    getOwnPropertyNames: tk4
  } = Object;
  var ek4 = Object.prototype.hasOwnProperty;
  var s30 = (A, B) => OL1(A, "name", {
    value: B,
    configurable: true
  });
  var A_4 = (A, B) => {
    for (var Q in B) {
      OL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var B_4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of tk4(B)) {
        if (!ek4.call(A, G) && G !== Q) {
          OL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = ok4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Q_4 = A => B_4(OL1({}, "__esModule", {
    value: true
  }), A);
  var qV2 = {};
  A_4(qV2, {
    fromProcess: () => J_4
  });
  NV2.exports = Q_4(qV2);
  var wV2 = W7();
  var a30 = nB();
  var Z_4 = X1("child_process");
  var G_4 = X1("util");
  var Y_4 = Aw();
  var I_4 = s30((A, B, Q) => {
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
    Y_4.setCredentialFeature(G, "CREDENTIALS_PROCESS", "w");
    return G;
  }, "getValidatedProcessCredentials");
  var W_4 = s30(async (A, B, Q) => {
    let Z = B[A];
    if (B[A]) {
      let G = Z.credential_process;
      if (G !== undefined) {
        let Y = G_4.promisify(Z_4.exec);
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
          return I_4(A, W, B);
        } catch (I) {
          throw new a30.CredentialsProviderError(I.message, {
            logger: Q
          });
        }
      } else {
        throw new a30.CredentialsProviderError(`Profile ${A} did not contain credential_process.`, {
          logger: Q
        });
      }
    } else {
      throw new a30.CredentialsProviderError(`Profile ${A} could not be found in shared credentials file.`, {
        logger: Q
      });
    }
  }, "resolveProcessCredentials");
  var J_4 = s30((A = {}) => async ({
    callerClientConfig: B
  } = {}) => {
    A.logger?.debug("@aws-sdk/credential-provider-process - fromProcess");
    let Q = await wV2.parseKnownFiles(A);
    return W_4(wV2.getProfileName({
      profile: A.profile ?? B?.profile
    }), Q, A.logger);
  }, "fromProcess");
}