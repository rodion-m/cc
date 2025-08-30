(yz8, _SA) => {
  var {
    defineProperty: yU1,
    getOwnPropertyDescriptor: Xx9,
    getOwnPropertyNames: Fx9
  } = Object;
  var Vx9 = Object.prototype.hasOwnProperty;
  var O00 = (A, B) => yU1(A, "name", {
    value: B,
    configurable: true
  });
  var Kx9 = (A, B) => {
    for (var Q in B) {
      yU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Hx9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Fx9(B)) {
        if (!Vx9.call(A, G) && G !== Q) {
          yU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Xx9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var zx9 = A => Hx9(yU1({}, "__esModule", {
    value: true
  }), A);
  var kSA = {};
  Kx9(kSA, {
    fromProcess: () => wx9
  });
  _SA.exports = zx9(kSA);
  var ySA = W7();
  var M00 = nB();
  var Dx9 = X1("child_process");
  var Cx9 = X1("util");
  var Ux9 = k$();
  var Ex9 = O00((A, B, Q) => {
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
    Ux9.setCredentialFeature(G, "CREDENTIALS_PROCESS", "w");
    return G;
  }, "getValidatedProcessCredentials");
  var $x9 = O00(async (A, B, Q) => {
    let Z = B[A];
    if (B[A]) {
      let G = Z.credential_process;
      if (G !== undefined) {
        let Y = Cx9.promisify(Dx9.exec);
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
          return Ex9(A, W, B);
        } catch (I) {
          throw new M00.CredentialsProviderError(I.message, {
            logger: Q
          });
        }
      } else {
        throw new M00.CredentialsProviderError(`Profile ${A} did not contain credential_process.`, {
          logger: Q
        });
      }
    } else {
      throw new M00.CredentialsProviderError(`Profile ${A} could not be found in shared credentials file.`, {
        logger: Q
      });
    }
  }, "resolveProcessCredentials");
  var wx9 = O00((A = {}) => async ({
    callerClientConfig: B
  } = {}) => {
    A.logger?.debug("@aws-sdk/credential-provider-process - fromProcess");
    let Q = await ySA.parseKnownFiles(A);
    return $x9(ySA.getProfileName({
      profile: A.profile ?? B?.profile
    }), Q, A.logger);
  }, "fromProcess");
}