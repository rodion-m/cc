function zT(A) {
  if (A === tX().opus41) {
    return "Opus 4.1";
  }
  if (A === tX().opus40) {
    return "Opus 4";
  }
  if (A === tX().sonnet40) {
    return "Sonnet 4";
  }
  if (A === tX().sonnet40 + "[1m]") {
    return "Sonnet 4 (with 1M token context)";
  }
  if (A === tX().sonnet37) {
    return "Sonnet 3.7";
  }
  if (A === tX().sonnet35) {
    return "Sonnet 3.5";
  }
  if (A === tX().haiku35) {
    return "Haiku 3.5";
  }
  return A;
}