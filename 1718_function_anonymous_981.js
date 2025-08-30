(HU8, lgA) => {
  var {
    defineProperty: iE1,
    getOwnPropertyDescriptor: Ls9,
    getOwnPropertyNames: Ms9
  } = Object;
  var Os9 = Object.prototype.hasOwnProperty;
  var pE1 = (A, B) => iE1(A, "name", {
    value: B,
    configurable: true
  });
  var Rs9 = (A, B) => {
    for (var Q in B) {
      iE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Ts9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Ms9(B)) {
        if (!Os9.call(A, G) && G !== Q) {
          iE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Ls9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Ps9 = A => Ts9(iE1({}, "__esModule", {
    value: true
  }), A);
  var ggA = {};
  Rs9(ggA, {
    NODE_APP_ID_CONFIG_OPTIONS: () => _s9,
    UA_APP_ID_ENV_NAME: () => dgA,
    UA_APP_ID_INI_NAME: () => cgA,
    createDefaultUserAgentProvider: () => mgA,
    crtAvailability: () => ugA,
    defaultUserAgent: () => js9
  });
  lgA.exports = Ps9(ggA);
  var hgA = X1("os");
  var N20 = X1("process");
  var ugA = {
    isCrtAvailable: false
  };
  var Ss9 = pE1(() => {
    if (ugA.isCrtAvailable) {
      return ["md/crt-avail"];
    }
    return null;
  }, "isCrtAvailable");
  var mgA = pE1(({
    serviceId: A,
    clientVersion: B
  }) => {
    return async Q => {
      let Z = [["aws-sdk-js", B], ["ua", "2.1"], [`os/${hgA.platform()}`, hgA.release()], ["lang/js"], ["md/nodejs", `${N20.versions.node}`]];
      let G = Ss9();
      if (G) {
        Z.push(G);
      }
      if (A) {
        Z.push([`api/${A}`, B]);
      }
      if (N20.env.AWS_EXECUTION_ENV) {
        Z.push([`exec-env/${N20.env.AWS_EXECUTION_ENV}`]);
      }
      let Y = await Q?.userAgentAppId?.();
      if (Y) {
        return [...Z, [`app/${Y}`]];
      } else {
        return [...Z];
      }
    };
  }, "createDefaultUserAgentProvider");
  var js9 = mgA;
  var ys9 = tn();
  var dgA = "AWS_SDK_UA_APP_ID";
  var cgA = "sdk_ua_app_id";
  var ks9 = "sdk-ua-app-id";
  var _s9 = {
    environmentVariableSelector: pE1(A => A[dgA], "environmentVariableSelector"),
    configFileSelector: pE1(A => A[cgA] ?? A[ks9], "configFileSelector"),
    default: ys9.DEFAULT_UA_APP_ID
  };
}