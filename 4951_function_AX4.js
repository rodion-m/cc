async function AX4() {
  let B = V0().oauthAccount?.organizationUuid;
  if (!B) {
    throw new Error("No organization ID available");
  }
  let Q = AV();
  if (Q.error) {
    throw new Error(`Auth error: ${Q.error}`);
  }
  let Z = {
    "Content-Type": "application/json",
    "User-Agent": lC(),
    ...Q.headers
  };
  try {
    let G = `https://api.anthropic.com/api/organization/${B}/claude_code_sonnet_1m_access`;
    return {
      hasAccess: (await GB.get(G, {
        headers: Z,
        timeout: 5000
      })).data.has_access,
      hasError: false
    };
  } catch (G) {
    w1(G);
    return {
      hasAccess: false,
      hasError: true
    };
  }
}