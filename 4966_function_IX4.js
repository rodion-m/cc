function IX4() {
  let A = qg("new_max_user_default_model", "tengu_external_model_override", null) ?? l40("tengu_external_model_override", null);
  if (A === null) {
    return null;
  }
  if (s61() === "active") {
    return {
      name: "opusplan"
    };
  }
  if (A.earliestFirstToken === undefined) {
    return A;
  }
  let Z = V0().claudeCodeFirstTokenDate;
  if (!Z) {
    return null;
  }
  let G = new Date(Z).getTime();
  let Y = new Date(A.earliestFirstToken).getTime();
  if (isNaN(Y)) {
    w1(new Error(`Invalid earliestRequiredTime in Statsig config tengu_default_model_override: ${A.earliestFirstToken}`));
    return null;
  }
  if (isNaN(G) || G < Y) {
    return null;
  }
  return A;
}