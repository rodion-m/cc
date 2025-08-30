function nXA(A) {
  let B = QY9.find(Z => Z.matches(A));
  if (!B) {
    return null;
  }
  let Q = {
    ...B.tip
  };
  if (A.code === "invalid_enum_value" && A.enumValues && !Q.suggestion) {
    Q.suggestion = `Valid values: ${A.enumValues.map(Z => `"${Z}"`).join(", ")}`;
  }
  if (!Q.docLink && A.path) {
    let Z = A.path.split(".")[0];
    if (Z) {
      Q.docLink = ZY9[Z];
    }
  }
  return Q;
}