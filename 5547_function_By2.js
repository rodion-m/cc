function By2(A) {
  if (A === undefined || A === null) {
    return null;
  }
  if (!A) {
    return [];
  }
  let B = [];
  if (typeof A === "string") {
    B = [A];
  } else if (Array.isArray(A)) {
    B = A.filter(Z => typeof Z === "string");
  }
  if (B.length === 0) {
    return [];
  }
  let Q = so(B);
  if (Q.includes("*")) {
    return ["*"];
  }
  return Q;
}