n9B => {
  Object.defineProperty(n9B, "__esModule", {
    value: true
  });
  n9B.unregisterGlobal = n9B.getGlobal = n9B.registerGlobal = undefined;
  var Rf6 = g9B();
  var ce = pC0();
  var Tf6 = i9B();
  var Pf6 = ce.VERSION.split(".")[0];
  var WG1 = Symbol.for(`opentelemetry.js.api.${Pf6}`);
  var JG1 = Rf6._globalThis;
  function Sf6(A, B, Q, Z = false) {
    let Y = JG1[WG1] = JG1[WG1] ?? {
      version: ce.VERSION
    };
    if (!Z && Y[A]) {
      let I = new Error(`@opentelemetry/api: Attempted duplicate registration of API: ${A}`);
      Q.error(I.stack || I.message);
      return false;
    }
    if (Y.version !== ce.VERSION) {
      let I = new Error(`@opentelemetry/api: Registration of version v${Y.version} for ${A} does not match previously registered API v${ce.VERSION}`);
      Q.error(I.stack || I.message);
      return false;
    }
    Y[A] = B;
    Q.debug(`@opentelemetry/api: Registered a global for ${A} v${ce.VERSION}.`);
    return true;
  }
  n9B.registerGlobal = Sf6;
  function jf6(A) {
    let Z = JG1[WG1]?.version;
    if (!Z || !Tf6.isCompatible(Z)) {
      return;
    }
    return JG1[WG1]?.[A];
  }
  n9B.getGlobal = jf6;
  function yf6(A, B) {
    B.debug(`@opentelemetry/api: Unregistering a global for ${A} v${ce.VERSION}.`);
    let Q = JG1[WG1];
    if (Q) {
      delete Q[A];
    }
  }
  n9B.unregisterGlobal = yf6;
}