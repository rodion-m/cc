async function GX4() {
  let A = V0();
  let B = A.oauthAccount?.organizationUuid;
  if (!B) {
    return;
  }
  if (!o2()) {
    let Q = await ZD1(GC());
    if (!Q) {
      return;
    }
    let {
      uuid: Z,
      rate_limit_tier: G
    } = Q.organization;
    let Y = {
      ...A.s1mNonSubscriberAccessCache,
      [Z]: {
        hasAccess: G === "auto_prepaid_tier_3" || G === "manual_tier_3",
        timestamp: Date.now()
      }
    };
    PA({
      ...A,
      s1mNonSubscriberAccessCache: Y
    });
    return;
  }
  try {
    let {
      hasAccess: Q
    } = await QX4();
    let Z = {
      ...A.s1mAccessCache,
      [B]: {
        hasAccess: Q,
        timestamp: Date.now()
      }
    };
    PA({
      ...A,
      s1mAccessCache: Z
    });
  } catch (Q) {
    x1("Failed to fetch and cache Sonnet-1M access");
    w1(Q);
  }
}