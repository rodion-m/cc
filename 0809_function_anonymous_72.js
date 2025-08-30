dv0 => {
  Object.defineProperty(dv0, "__esModule", {
    value: true
  });
  dv0._createLayerParameterExposure = dv0._createConfigExposure = dv0._mapExposures = dv0._createGateExposure = dv0._isExposureEvent = undefined;
  var gv0 = "statsig::config_exposure";
  var uv0 = "statsig::gate_exposure";
  var mv0 = "statsig::layer_exposure";
  var Vd1 = (A, B, Q, Z, G) => {
    if (Q.bootstrapMetadata) {
      Z.bootstrapMetadata = Q.bootstrapMetadata;
    }
    return {
      eventName: A,
      user: B,
      value: null,
      metadata: W4Q(Q, Z),
      secondaryExposures: G,
      time: Date.now()
    };
  };
  var Z4Q = ({
    eventName: A
  }) => {
    return A === uv0 || A === gv0 || A === mv0;
  };
  dv0._isExposureEvent = Z4Q;
  var G4Q = (A, B, Q) => {
    let I = {
      gate: B.name,
      gateValue: String(B.value),
      ruleID: B.ruleID
    };
    if (B.__evaluation?.version != null) {
      I.configVersion = B.__evaluation.version;
    }
    return Vd1(uv0, A, B.details, I, dX1(B.__evaluation?.secondary_exposures ?? [], Q));
  };
  dv0._createGateExposure = G4Q;
  function dX1(A, B) {
    return A.map(Q => {
      if (typeof Q === "string") {
        return (B ?? {})[Q];
      }
      return Q;
    }).filter(Q => Q != null);
  }
  dv0._mapExposures = dX1;
  var Y4Q = (A, B, Q) => {
    let W = {
      config: B.name,
      ruleID: B.ruleID
    };
    if (B.__evaluation?.version != null) {
      W.configVersion = B.__evaluation.version;
    }
    if (B.__evaluation?.passed != null) {
      W.rulePassed = String(B.__evaluation.passed);
    }
    return Vd1(gv0, A, B.details, W, dX1(B.__evaluation?.secondary_exposures ?? [], Q));
  };
  dv0._createConfigExposure = Y4Q;
  var I4Q = (A, B, Q, Z) => {
    var G;
    let J = B.__evaluation;
    let X = ((G = J?.explicit_parameters) === null || G === undefined ? undefined : G.includes(Q)) === true;
    let F = "";
    let V = J?.undelegated_secondary_exposures ?? [];
    if (X) {
      F = J.allocated_experiment_name ?? "";
      V = J.secondary_exposures;
    }
    let K = {
      config: B.name,
      parameterName: Q,
      ruleID: B.ruleID,
      allocatedExperiment: F,
      isExplicitParameter: String(X)
    };
    if (B.__evaluation?.version != null) {
      K.configVersion = B.__evaluation.version;
    }
    return Vd1(mv0, A, B.details, K, dX1(V, Z));
  };
  dv0._createLayerParameterExposure = I4Q;
  var W4Q = (A, B) => {
    B.reason = A.reason;
    if (A.lcut) {
      B.lcut = String(A.lcut);
    }
    if (A.receivedAt) {
      B.receivedAt = String(A.receivedAt);
    }
    return B;
  };
}