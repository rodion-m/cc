(QC8, s_A) => {
  var {
    defineProperty: iU1,
    getOwnPropertyDescriptor: fm9,
    getOwnPropertyNames: hm9
  } = Object;
  var gm9 = Object.prototype.hasOwnProperty;
  var NA0 = (A, B) => iU1(A, "name", {
    value: B,
    configurable: true
  });
  var um9 = (A, B) => {
    for (var Q in B) {
      iU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var mm9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of hm9(B)) {
        if (!gm9.call(A, G) && G !== Q) {
          iU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = fm9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var dm9 = A => mm9(iU1({}, "__esModule", {
    value: true
  }), A);
  var i_A = {};
  um9(i_A, {
    emitWarningIfUnsupportedVersion: () => cm9,
    setCredentialFeature: () => n_A,
    setFeature: () => a_A,
    state: () => qA0
  });
  s_A.exports = dm9(i_A);
  var qA0 = {
    warningEmitted: false
  };
  var cm9 = NA0(A => {
    if (A && !qA0.warningEmitted && parseInt(A.substring(1, A.indexOf("."))) < 18) {
      qA0.warningEmitted = true;
      process.emitWarning(`NodeDeprecationWarning: The AWS SDK for JavaScript (v3) will
no longer support Node.js 16.x on January 6, 2025.

To continue receiving updates to AWS services, bug fixes, and security
updates please upgrade to a supported Node.js LTS version.

More information can be found at: https://a.co/74kJMmI`);
    }
  }, "emitWarningIfUnsupportedVersion");
  function n_A(A, B, Q) {
    if (!A.$source) {
      A.$source = {};
    }
    A.$source[B] = Q;
    return A;
  }
  NA0(n_A, "setCredentialFeature");
  function a_A(A, B, Q) {
    if (!A.__aws_sdk_context) {
      A.__aws_sdk_context = {
        features: {}
      };
    } else if (!A.__aws_sdk_context.features) {
      A.__aws_sdk_context.features = {};
    }
    A.__aws_sdk_context.features[B] = Q;
  }
  NA0(a_A, "setFeature");
}