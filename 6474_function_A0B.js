function A0B() {
  let [A] = bP.useState(() => {
    let B = V0();
    let Q = B.recommendedSubscription || "";
    let Z = B.subscriptionUpsellShownCount ?? 0;
    if (!["pro", "max5x", "max20x"].includes(Q) || Z >= 5) {
      return false;
    }
    return true;
  });
  bP.useEffect(() => {
    if (A) {
      let B = V0();
      let Q = (B.subscriptionUpsellShownCount ?? 0) + 1;
      if (B.subscriptionUpsellShownCount !== Q) {
        PA({
          ...B,
          subscriptionUpsellShownCount: Q
        });
        J1("tengu_subscription_upsell_shown", {});
      }
    }
  }, [A]);
  return A;
}