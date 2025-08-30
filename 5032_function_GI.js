function GI() {
  if (SA2()) {
    return PA2();
  }
  if (!EU()) {
    return null;
  }
  let A = ZZ();
  if (!A) {
    return null;
  }
  return A.subscriptionType ?? null;
}