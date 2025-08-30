yL => {
  var Ln4 = yL && yL.__createBinding || (Object.create ? function (A, B, Q, Z = Q) {
    var G = Object.getOwnPropertyDescriptor(B, Q);
    if (!G || ("get" in G ? !B.__esModule : G.writable || G.configurable)) {
      G = {
        enumerable: true,
        get: function () {
          return B[Q];
        }
      };
    }
    Object.defineProperty(A, Z, G);
  } : function (A, B, Q, Z = Q) {
    A[Z] = B[Q];
  });
  var Mn4 = yL && yL.__setModuleDefault || (Object.create ? function (A, B) {
    Object.defineProperty(A, "default", {
      enumerable: true,
      value: B
    });
  } : function (A, B) {
    A.default = B;
  });
  var On4 = yL && yL.__importStar || function () {
    function A(B) {
      A = Object.getOwnPropertyNames || function (Q) {
        var Z = [];
        for (var G in Q) {
          if (Object.prototype.hasOwnProperty.call(Q, G)) {
            Z[Z.length] = G;
          }
        }
        return Z;
      };
      return A(B);
    }
    return function (B) {
      if (B && B.__esModule) {
        return B;
      }
      var Q = {};
      if (B != null) {
        for (var Z = A(B), G = 0; G < Z.length; G++) {
          if (Z[G] !== "default") {
            Ln4(Q, B, Z[G]);
          }
        }
      }
      Mn4(Q, B);
      return Q;
    };
  }();
  Object.defineProperty(yL, "__esModule", {
    value: true
  });
  yL.fromTemporaryCredentials = undefined;
  var Rn4 = zB();
  var oq2 = nB();
  var Tn4 = "us-east-1";
  var Pn4 = (A, B, Q) => {
    let Z;
    return async (G = {}) => {
      let {
        callerClientConfig: Y
      } = G;
      let I = A.clientConfig?.profile ?? Y?.profile;
      let W = A.logger ?? Y?.logger;
      W?.debug("@aws-sdk/credential-providers - fromTemporaryCredentials (STS)");
      let J = {
        ...A.params,
        RoleSessionName: A.params.RoleSessionName ?? "aws-sdk-js-" + Date.now()
      };
      if (J?.SerialNumber) {
        if (!A.mfaCodeProvider) {
          throw new oq2.CredentialsProviderError("Temporary credential requires multi-factor authentication, but no MFA code callback was provided.", {
            tryNextLink: false,
            logger: W
          });
        }
        J.TokenCode = await A.mfaCodeProvider(J?.SerialNumber);
      }
      let {
        AssumeRoleCommand: X,
        STSClient: F
      } = await Promise.resolve().then(() => On4(rq2()));
      if (!Z) {
        let K = typeof B === "function" ? B() : undefined;
        let H = [A.masterCredentials, A.clientConfig?.credentials, void Y?.credentials, Y?.credentialDefaultProvider?.(), K];
        let z = "STS client default credentials";
        if (H[0]) {
          z = "options.masterCredentials";
        } else if (H[1]) {
          z = "options.clientConfig.credentials";
        } else if (H[2]) {
          z = "caller client's credentials";
          throw new Error("fromTemporaryCredentials recursion in callerClientConfig.credentials");
        } else if (H[3]) {
          z = "caller client's credentialDefaultProvider";
        } else if (H[4]) {
          z = "AWS SDK default credentials";
        }
        let D = [A.clientConfig?.region, Y?.region, await Q?.({
          profile: I
        }), Tn4];
        let C = "default partition's default region";
        if (D[0]) {
          C = "options.clientConfig.region";
        } else if (D[1]) {
          C = "caller client's region";
        } else if (D[2]) {
          C = "file or env region";
        }
        let w = [tq2(A.clientConfig?.requestHandler), tq2(Y?.requestHandler)];
        let L = "STS default requestHandler";
        if (w[0]) {
          L = "options.clientConfig.requestHandler";
        } else if (w[1]) {
          L = "caller client's requestHandler";
        }
        W?.debug?.(`@aws-sdk/credential-providers - fromTemporaryCredentials STS client init with ${C}=${await Rn4.normalizeProvider(mM1(D))()}, ${z}, ${L}.`);
        Z = new F({
          ...A.clientConfig,
          credentials: mM1(H),
          logger: W,
          profile: I,
          region: mM1(D),
          requestHandler: mM1(w)
        });
      }
      if (A.clientPlugins) {
        for (let K of A.clientPlugins) {
          Z.middlewareStack.use(K);
        }
      }
      let {
        Credentials: V
      } = await Z.send(new X(J));
      if (!V || !V.AccessKeyId || !V.SecretAccessKey) {
        throw new oq2.CredentialsProviderError(`Invalid response from STS.assumeRole call with role ${J.RoleArn}`, {
          logger: W
        });
      }
      return {
        accessKeyId: V.AccessKeyId,
        secretAccessKey: V.SecretAccessKey,
        sessionToken: V.SessionToken,
        expiration: V.Expiration,
        credentialScope: V.CredentialScope
      };
    };
  };
  yL.fromTemporaryCredentials = Pn4;
  var tq2 = A => {
    if (A?.metadata?.handlerProtocol === "h2") {
      return undefined;
    } else {
      return A;
    }
  };
  var mM1 = A => {
    for (let B of A) {
      if (B !== undefined) {
        return B;
      }
    }
  };
}