function _j6() {
  if (dZ() !== "firstParty") {
    return false;
  }
  if (o2()) {
    return false;
  }
  let {
    source: B
  } = ZV(false);
  let Z = V0().oauthAccount?.organizationUuid;
  if (B !== "/login managed key" || !Z) {
    return false;
  }
  return true;
}