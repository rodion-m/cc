function MeB(A) {
  if (typeof A.constructor == "function" && !kc(A)) {
    return IS0(mc(A));
  } else {
    return {};
  }
}