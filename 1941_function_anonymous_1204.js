(gM8, fG2) => {
  var {
    defineProperty: uN1,
    getOwnPropertyDescriptor: oL4,
    getOwnPropertyNames: tL4
  } = Object;
  var eL4 = Object.prototype.hasOwnProperty;
  var mN1 = (A, B) => uN1(A, "name", {
    value: B,
    configurable: true
  });
  var AM4 = (A, B) => {
    for (var Q in B) {
      uN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var BM4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of tL4(B)) {
        if (!eL4.call(A, G) && G !== Q) {
          uN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = oL4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var QM4 = A => BM4(uN1({}, "__esModule", {
    value: true
  }), A);
  var _G2 = {};
  AM4(_G2, {
    emitWarningIfUnsupportedVersion: () => ZM4,
    setCredentialFeature: () => xG2,
    setFeature: () => vG2,
    setTokenFeature: () => bG2,
    state: () => A70
  });
  fG2.exports = QM4(_G2);
  var A70 = {
    warningEmitted: false
  };
  var ZM4 = mN1(A => {
    if (A && !A70.warningEmitted && parseInt(A.substring(1, A.indexOf("."))) < 18) {
      A70.warningEmitted = true;
      process.emitWarning(`NodeDeprecationWarning: The AWS SDK for JavaScript (v3) will
no longer support Node.js 16.x on January 6, 2025.

To continue receiving updates to AWS services, bug fixes, and security
updates please upgrade to a supported Node.js LTS version.

More information can be found at: https://a.co/74kJMmI`);
    }
  }, "emitWarningIfUnsupportedVersion");
  function xG2(A, B, Q) {
    if (!A.$source) {
      A.$source = {};
    }
    A.$source[B] = Q;
    return A;
  }
  mN1(xG2, "setCredentialFeature");
  function vG2(A, B, Q) {
    if (!A.__aws_sdk_context) {
      A.__aws_sdk_context = {
        features: {}
      };
    } else if (!A.__aws_sdk_context.features) {
      A.__aws_sdk_context.features = {};
    }
    A.__aws_sdk_context.features[B] = Q;
  }
  mN1(vG2, "setFeature");
  function bG2(A, B, Q) {
    if (!A.$source) {
      A.$source = {};
    }
    A.$source[B] = Q;
    return A;
  }
  mN1(bG2, "setTokenFeature");
}