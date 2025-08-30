function m_6() {
  if (_D0()) {
    return;
  }
  let A = dA.terminal || "unknown";
  let B = V0();
  PA({
    ...B,
    hasIdeOnboardingBeenShown: {
      ...B.hasIdeOnboardingBeenShown,
      [A]: true
    }
  });
}