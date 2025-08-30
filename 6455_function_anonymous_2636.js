function (A, B) {
  var {
    undefinedReplacement: Q,
    stringifyReplacer: Z
  } = B;
  var G = Z === undefined ? function (Y, I) {
    if (typeof I === "undefined") {
      return Q;
    } else {
      return I;
    }
  } : Z;
  if (typeof A === "string") {
    return A;
  } else {
    return JSON.stringify($z0(A, null, null, G), G, "  ");
  }
}