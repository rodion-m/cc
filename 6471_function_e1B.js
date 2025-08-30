async function e1B() {
  if (dZ() !== "firstParty" || o2()) {
    return;
  }
  let B = V0();
  let Q = B.oauthAccount?.organizationUuid;
  if (!Q) {
    return;
  }
  try {
    let Z = t6();
    let G = await GB.get(`${Z.BASE_API_URL}/api/organization/${Q}/claude_code_recommended_subscription`);
    let Y = G.data ? G.data.recommended_subscription || "" : "";
    if (B.recommendedSubscription !== Y) {
      PA({
        ...B,
        recommendedSubscription: Y
      });
    }
  } catch (Z) {}
}