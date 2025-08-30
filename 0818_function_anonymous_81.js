Kb0 => {
  Object.defineProperty(Kb0, "__esModule", {
    value: true
  });
  Kb0._getFullUserHash = Kb0._normalizeUser = undefined;
  var u4Q = Hl();
  var m4Q = vX();
  function d4Q(A, B, Q) {
    try {
      let Z = JSON.parse(JSON.stringify(A));
      if (B != null && B.environment != null) {
        Z.statsigEnvironment = B.environment;
      } else if (Q != null) {
        Z.statsigEnvironment = {
          tier: Q
        };
      }
      return Z;
    } catch (Z) {
      m4Q.Log.error("Failed to JSON.stringify user");
      return {
        statsigEnvironment: undefined
      };
    }
  }
  Kb0._normalizeUser = d4Q;
  function c4Q(A) {
    if (A) {
      return u4Q._DJB2Object(A);
    } else {
      return null;
    }
  }
  Kb0._getFullUserHash = c4Q;
}