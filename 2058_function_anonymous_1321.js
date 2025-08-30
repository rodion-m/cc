jL => {
  var qi4 = jL && jL.__createBinding || (Object.create ? function (A, B, Q, Z = Q) {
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
  var Ni4 = jL && jL.__setModuleDefault || (Object.create ? function (A, B) {
    Object.defineProperty(A, "default", {
      enumerable: true,
      value: B
    });
  } : function (A, B) {
    A.default = B;
  });
  var Li4 = jL && jL.__importStar || function () {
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
            qi4(Q, B, Z[G]);
          }
        }
      }
      Ni4(Q, B);
      return Q;
    };
  }();
  Object.defineProperty(jL, "__esModule", {
    value: true
  });
  jL.fromWebToken = undefined;
  var Mi4 = A => async B => {
    A.logger?.debug("@aws-sdk/credential-provider-web-identity - fromWebToken");
    let {
      roleArn: Q,
      roleSessionName: Z,
      webIdentityToken: G,
      providerId: Y,
      policyArns: I,
      policy: W,
      durationSeconds: J
    } = A;
    let {
      roleAssumerWithWebIdentity: X
    } = A;
    if (!X) {
      let {
        getDefaultRoleAssumerWithWebIdentity: F
      } = await Promise.resolve().then(() => Li4(wM1()));
      X = F({
        ...A.clientConfig,
        credentialProviderLogger: A.logger,
        parentClientConfig: {
          ...B?.callerClientConfig,
          ...A.parentClientConfig
        }
      }, A.clientPlugins);
    }
    return X({
      RoleArn: Q,
      RoleSessionName: Z ?? `aws-sdk-js-session-${Date.now()}`,
      WebIdentityToken: G,
      ProviderId: Y,
      PolicyArns: I,
      Policy: W,
      DurationSeconds: J
    });
  };
  jL.fromWebToken = Mi4;
}