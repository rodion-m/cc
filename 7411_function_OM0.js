function OM0({
  clearOnboarding: A = false
}) {
  UN2();
  Kz().delete();
  RM0();
  let Q = V0();
  if (A) {
    Q.hasCompletedOnboarding = false;
    Q.subscriptionNoticeCount = 0;
    Q.hasAvailableSubscription = false;
    if (Q.customApiKeyResponses?.approved) {
      Q.customApiKeyResponses.approved = [];
    }
  }
  Q.oauthAccount = undefined;
  PA(Q);
}