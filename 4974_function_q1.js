function $q1() {
  if (o2() && !OG()) {
    return $g.description;
  }
  switch (Eq1()) {
    case n61.value:
      return n61.description;
    case $g.value:
      return $g.description;
    case hk.value:
      return hk.description;
  }
  let B = V0().fallbackAvailableWarningThreshold;
  if (B === undefined) {
    return "Use Opus 4.1 or Sonnet 4 based on Max usage limits";
  }
  return `Opus 4.1 for up to ${(B * 100).toFixed(0)}% of usage limits, then use Sonnet 4`;
}