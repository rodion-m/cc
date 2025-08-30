(XP8, aC2) => {
  var {
    defineProperty: zM1,
    getOwnPropertyDescriptor: Fm4,
    getOwnPropertyNames: Vm4
  } = Object;
  var Km4 = Object.prototype.hasOwnProperty;
  var HM1 = (A, B) => zM1(A, "name", {
    value: B,
    configurable: true
  });
  var Hm4 = (A, B) => {
    for (var Q in B) {
      zM1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var zm4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Vm4(B)) {
        if (!Km4.call(A, G) && G !== Q) {
          zM1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Fm4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Dm4 = A => zm4(zM1({}, "__esModule", {
    value: true
  }), A);
  var cC2 = {};
  Hm4(cC2, {
    NODE_APP_ID_CONFIG_OPTIONS: () => wm4,
    UA_APP_ID_ENV_NAME: () => iC2,
    UA_APP_ID_INI_NAME: () => nC2,
    createDefaultUserAgentProvider: () => pC2,
    crtAvailability: () => lC2,
    defaultUserAgent: () => Um4
  });
  aC2.exports = Dm4(cC2);
  var dC2 = X1("os");
  var YG0 = X1("process");
  var lC2 = {
    isCrtAvailable: false
  };
  var Cm4 = HM1(() => {
    if (lC2.isCrtAvailable) {
      return ["md/crt-avail"];
    }
    return null;
  }, "isCrtAvailable");
  var pC2 = HM1(({
    serviceId: A,
    clientVersion: B
  }) => {
    return async Q => {
      let Z = [["aws-sdk-js", B], ["ua", "2.1"], [`os/${dC2.platform()}`, dC2.release()], ["lang/js"], ["md/nodejs", `${YG0.versions.node}`]];
      let G = Cm4();
      if (G) {
        Z.push(G);
      }
      if (A) {
        Z.push([`api/${A}`, B]);
      }
      if (YG0.env.AWS_EXECUTION_ENV) {
        Z.push([`exec-env/${YG0.env.AWS_EXECUTION_ENV}`]);
      }
      let Y = await Q?.userAgentAppId?.();
      if (Y) {
        return [...Z, [`app/${Y}`]];
      } else {
        return [...Z];
      }
    };
  }, "createDefaultUserAgentProvider");
  var Um4 = pC2;
  var Em4 = e51();
  var iC2 = "AWS_SDK_UA_APP_ID";
  var nC2 = "sdk_ua_app_id";
  var $m4 = "sdk-ua-app-id";
  var wm4 = {
    environmentVariableSelector: HM1(A => A[iC2], "environmentVariableSelector"),
    configFileSelector: HM1(A => A[nC2] ?? A[$m4], "configFileSelector"),
    default: Em4.DEFAULT_UA_APP_ID
  };
}