(QM8, g82) => {
  var {
    defineProperty: $N1,
    getOwnPropertyDescriptor: M$4,
    getOwnPropertyNames: O$4
  } = Object;
  var R$4 = Object.prototype.hasOwnProperty;
  var r50 = (A, B) => $N1(A, "name", {
    value: B,
    configurable: true
  });
  var T$4 = (A, B) => {
    for (var Q in B) {
      $N1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var P$4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of O$4(B)) {
        if (!R$4.call(A, G) && G !== Q) {
          $N1(A, G, {
            get: () => B[G],
            enumerable: !(Z = M$4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var S$4 = A => P$4($N1({}, "__esModule", {
    value: true
  }), A);
  var h82 = {};
  T$4(h82, {
    fromProcess: () => v$4
  });
  g82.exports = S$4(h82);
  var f82 = W7();
  var s50 = nB();
  var j$4 = X1("child_process");
  var y$4 = X1("util");
  var k$4 = pC();
  var _$4 = r50((A, B, Q) => {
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
    k$4.setCredentialFeature(G, "CREDENTIALS_PROCESS", "w");
    return G;
  }, "getValidatedProcessCredentials");
  var x$4 = r50(async (A, B, Q) => {
    let Z = B[A];
    if (B[A]) {
      let G = Z.credential_process;
      if (G !== undefined) {
        let Y = y$4.promisify(j$4.exec);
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
          return _$4(A, W, B);
        } catch (I) {
          throw new s50.CredentialsProviderError(I.message, {
            logger: Q
          });
        }
      } else {
        throw new s50.CredentialsProviderError(`Profile ${A} did not contain credential_process.`, {
          logger: Q
        });
      }
    } else {
      throw new s50.CredentialsProviderError(`Profile ${A} could not be found in shared credentials file.`, {
        logger: Q
      });
    }
  }, "resolveProcessCredentials");
  var v$4 = r50((A = {}) => async ({
    callerClientConfig: B
  } = {}) => {
    A.logger?.debug("@aws-sdk/credential-provider-process - fromProcess");
    let Q = await f82.parseKnownFiles(A);
    return x$4(f82.getProfileName({
      profile: A.profile ?? B?.profile
    }), Q, A.logger);
  }, "fromProcess");
}