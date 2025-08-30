function TC0(A) {
  let B = o2();
  if (!ve(B)) {
    if (Hm.status !== "allowed" || Hm.resetsAt) {
      yC0({
        status: "allowed",
        unifiedRateLimitFallbackAvailable: false,
        isUsingOverage: false
      });
    }
    return;
  }
  let Q = wC0(A);
  let Z = aQB(Q);
  if (!AX1(Hm, Z)) {
    yC0(Z);
  }
}