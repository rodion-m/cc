function Eg() {
  let A = V0();
  let B = A.oauthAccount?.organizationUuid;
  if (!B) {
    return {
      hasAccess: false,
      needsRefresh: false
    };
  }
  let Q = (o2() ? A.s1mAccessCache : A.s1mNonSubscriberAccessCache)?.[B];
  let Z = Date.now();
  if (!Q) {
    return {
      hasAccess: false,
      needsRefresh: true
    };
  }
  let {
    hasAccess: G,
    timestamp: Y
  } = Q;
  let I = Z - Y > ZX4;
  return {
    hasAccess: G,
    needsRefresh: I
  };
}