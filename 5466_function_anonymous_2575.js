() => {
  if (Cj2() || D9().projectOnboardingSeenCount >= 4 || process.env.IS_DEMO) {
    return false;
  }
  return !qg("cc_simple_onboarding", "show_simplified_onboarding", false);
}