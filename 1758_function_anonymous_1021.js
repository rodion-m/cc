aN => {
  var EB4 = aN && aN.__createBinding || (Object.create ? function (A, B, Q, Z = Q) {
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
  var $B4 = aN && aN.__setModuleDefault || (Object.create ? function (A, B) {
    Object.defineProperty(A, "default", {
      enumerable: true,
      value: B
    });
  } : function (A, B) {
    A.default = B;
  });
  var wB4 = aN && aN.__importStar || function (A) {
    if (A && A.__esModule) {
      return A;
    }
    var B = {};
    if (A != null) {
      for (var Q in A) {
        if (Q !== "default" && Object.prototype.hasOwnProperty.call(A, Q)) {
          EB4(B, A, Q);
        }
      }
    }
    $B4(B, A);
    return B;
  };
  Object.defineProperty(aN, "__esModule", {
    value: true
  });
  aN.fromWebToken = undefined;
  var qB4 = A => async B => {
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
      } = await Promise.resolve().then(() => wB4(ZQ0()));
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
  aN.fromWebToken = qB4;
}