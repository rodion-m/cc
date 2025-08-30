(IT8, pH2) => {
  var {
    defineProperty: xL1,
    getOwnPropertyDescriptor: Vb4,
    getOwnPropertyNames: Kb4
  } = Object;
  var Hb4 = Object.prototype.hasOwnProperty;
  var vL1 = (A, B) => xL1(A, "name", {
    value: B,
    configurable: true
  });
  var zb4 = (A, B) => {
    for (var Q in B) {
      xL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Db4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Kb4(B)) {
        if (!Hb4.call(A, G) && G !== Q) {
          xL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Vb4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Cb4 = A => Db4(xL1({}, "__esModule", {
    value: true
  }), A);
  var mH2 = {};
  zb4(mH2, {
    emitWarningIfUnsupportedVersion: () => Ub4,
    setCredentialFeature: () => dH2,
    setFeature: () => cH2,
    setTokenFeature: () => lH2,
    state: () => DZ0
  });
  pH2.exports = Cb4(mH2);
  var DZ0 = {
    warningEmitted: false
  };
  var Ub4 = vL1(A => {
    if (A && !DZ0.warningEmitted && parseInt(A.substring(1, A.indexOf("."))) < 18) {
      DZ0.warningEmitted = true;
      process.emitWarning(`NodeDeprecationWarning: The AWS SDK for JavaScript (v3) will
no longer support Node.js 16.x on January 6, 2025.

To continue receiving updates to AWS services, bug fixes, and security
updates please upgrade to a supported Node.js LTS version.

More information can be found at: https://a.co/74kJMmI`);
    }
  }, "emitWarningIfUnsupportedVersion");
  function dH2(A, B, Q) {
    if (!A.$source) {
      A.$source = {};
    }
    A.$source[B] = Q;
    return A;
  }
  vL1(dH2, "setCredentialFeature");
  function cH2(A, B, Q) {
    if (!A.__aws_sdk_context) {
      A.__aws_sdk_context = {
        features: {}
      };
    } else if (!A.__aws_sdk_context.features) {
      A.__aws_sdk_context.features = {};
    }
    A.__aws_sdk_context.features[B] = Q;
  }
  vL1(cH2, "setFeature");
  function lH2(A, B, Q) {
    if (!A.$source) {
      A.$source = {};
    }
    A.$source[B] = Q;
    return A;
  }
  vL1(lH2, "setTokenFeature");
}