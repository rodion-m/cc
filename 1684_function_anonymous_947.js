(ZC8, ZxA) => {
  var {
    defineProperty: nU1,
    getOwnPropertyDescriptor: lm9,
    getOwnPropertyNames: pm9
  } = Object;
  var im9 = Object.prototype.hasOwnProperty;
  var nm9 = (A, B) => nU1(A, "name", {
    value: B,
    configurable: true
  });
  var am9 = (A, B) => {
    for (var Q in B) {
      nU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var sm9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of pm9(B)) {
        if (!im9.call(A, G) && G !== Q) {
          nU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = lm9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var rm9 = A => sm9(nU1({}, "__esModule", {
    value: true
  }), A);
  var r_A = {};
  am9(r_A, {
    ENV_ACCOUNT_ID: () => QxA,
    ENV_CREDENTIAL_SCOPE: () => BxA,
    ENV_EXPIRATION: () => AxA,
    ENV_KEY: () => o_A,
    ENV_SECRET: () => t_A,
    ENV_SESSION: () => e_A,
    fromEnv: () => em9
  });
  ZxA.exports = rm9(r_A);
  var om9 = uN();
  var tm9 = nB();
  var o_A = "AWS_ACCESS_KEY_ID";
  var t_A = "AWS_SECRET_ACCESS_KEY";
  var e_A = "AWS_SESSION_TOKEN";
  var AxA = "AWS_CREDENTIAL_EXPIRATION";
  var BxA = "AWS_CREDENTIAL_SCOPE";
  var QxA = "AWS_ACCOUNT_ID";
  var em9 = nm9(A => async () => {
    A?.logger?.debug("@aws-sdk/credential-provider-env - fromEnv");
    let B = process.env[o_A];
    let Q = process.env[t_A];
    let Z = process.env[e_A];
    let G = process.env[AxA];
    let Y = process.env[BxA];
    let I = process.env[QxA];
    if (B && Q) {
      let W = {
        accessKeyId: B,
        secretAccessKey: Q,
        ...(Z && {
          sessionToken: Z
        }),
        ...(G && {
          expiration: new Date(G)
        }),
        ...(Y && {
          credentialScope: Y
        }),
        ...(I && {
          accountId: I
        })
      };
      om9.setCredentialFeature(W, "CREDENTIALS_ENV_VARS", "g");
      return W;
    }
    throw new tm9.CredentialsProviderError("Unable to find environment variable credentials.", {
      logger: A?.logger
    });
  }, "fromEnv");
}