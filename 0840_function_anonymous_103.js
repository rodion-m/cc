Tf0 => {
  Object.defineProperty(Tf0, "__esModule", {
    value: true
  });
  Tf0._makeTypedGet = Tf0._mergeOverride = Tf0._makeLayer = Tf0._makeExperiment = Tf0._makeDynamicConfig = Tf0._makeFeatureGate = undefined;
  var t6Q = vX();
  var e6Q = hX1();
  var A5Q = "default";
  function xd1(A, B, Q, Z) {
    return {
      name: A,
      details: B,
      ruleID: Q?.rule_id ?? A5Q,
      __evaluation: Q,
      value: Z
    };
  }
  function B5Q(A, B, Q) {
    return xd1(A, B, Q, Q?.value === true);
  }
  Tf0._makeFeatureGate = B5Q;
  function Rf0(A, B, Q) {
    let G = Q?.value ?? {};
    return Object.assign(Object.assign({}, xd1(A, B, Q, G)), {
      get: IF1(A, Q?.value)
    });
  }
  Tf0._makeDynamicConfig = Rf0;
  function Q5Q(A, B, Q) {
    let G = Rf0(A, B, Q);
    return Object.assign(Object.assign({}, G), {
      groupName: Q?.group_name ?? null
    });
  }
  Tf0._makeExperiment = Q5Q;
  function Z5Q(A, B, Q, Z) {
    return Object.assign(Object.assign({}, xd1(A, B, Q, undefined)), {
      get: IF1(A, Q?.value, Z),
      groupName: Q?.group_name ?? null,
      __value: Q?.value ?? {}
    });
  }
  Tf0._makeLayer = Z5Q;
  function G5Q(A, B, Q, Z) {
    return Object.assign(Object.assign(Object.assign({}, A), B), {
      get: IF1(A.name, Q, Z)
    });
  }
  Tf0._mergeOverride = G5Q;
  function IF1(A, B, Q) {
    return (Z, G) => {
      let I = B?.[Z] ?? null;
      if (I == null) {
        return G ?? null;
      }
      if (G != null && !e6Q._isTypeMatch(I, G)) {
        t6Q.Log.warn(`Parameter type mismatch. '${A}.${Z}' was found to be type '${typeof I}' but fallback/return type is '${typeof G}'. See https://docs.statsig.com/client/javascript-sdk/#typed-getters`);
        return G ?? null;
      }
      if (Q !== null && Q !== undefined) {
        Q(Z);
      }
      return I;
    };
  }
  Tf0._makeTypedGet = IF1;
}