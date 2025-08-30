async function ID1() {
  let B = V0().oauthAccount?.organizationUuid;
  if (B) {
    return B;
  }
  let Q = ZZ()?.accessToken;
  if (Q === undefined) {
    return null;
  }
  let G = (await V91(Q))?.organization?.uuid;
  if (!G) {
    return null;
  }
  return G;
}