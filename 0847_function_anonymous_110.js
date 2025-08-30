if0 => {
  Object.defineProperty(if0, "__esModule", {
    value: true
  });
  if0._makeParamStoreGetter = undefined;
  var pf0 = bj();
  var JF1 = {
    disableExposureLog: true
  };
  function XF1(A) {
    return A == null || A.disableExposureLog === false;
  }
  function fd1(A, B) {
    return B != null && !pf0._isTypeMatch(A, B);
  }
  function L5Q(A, B) {
    return A.value;
  }
  function M5Q(A, B, Q) {
    if (A.getFeatureGate(B.gate_name, XF1(Q) ? undefined : JF1).value) {
      return B.pass_value;
    }
    return B.fail_value;
  }
  function O5Q(A, B, Q, Z) {
    let Y = A.getDynamicConfig(B.config_name, JF1).get(B.param_name);
    if (fd1(Y, Q)) {
      return Q;
    }
    if (XF1(Z)) {
      A.getDynamicConfig(B.config_name);
    }
    return Y;
  }
  function R5Q(A, B, Q, Z) {
    let Y = A.getExperiment(B.experiment_name, JF1).get(B.param_name);
    if (fd1(Y, Q)) {
      return Q;
    }
    if (XF1(Z)) {
      A.getExperiment(B.experiment_name);
    }
    return Y;
  }
  function T5Q(A, B, Q, Z) {
    let Y = A.getLayer(B.layer_name, JF1).get(B.param_name);
    if (fd1(Y, Q)) {
      return Q;
    }
    if (XF1(Z)) {
      A.getLayer(B.layer_name).get(B.param_name);
    }
    return Y;
  }
  function P5Q(A, B, Q) {
    return (Z, G) => {
      if (B == null) {
        return G;
      }
      let Y = B[Z];
      if (Y == null || G != null && pf0._typeOf(G) !== Y.param_type) {
        return G;
      }
      switch (Y.ref_type) {
        case "static":
          return L5Q(Y, Q);
        case "gate":
          return M5Q(A, Y, Q);
        case "dynamic_config":
          return O5Q(A, Y, G, Q);
        case "experiment":
          return R5Q(A, Y, G, Q);
        case "layer":
          return T5Q(A, Y, G, Q);
        default:
          return G;
      }
    };
  }
  if0._makeParamStoreGetter = P5Q;
}