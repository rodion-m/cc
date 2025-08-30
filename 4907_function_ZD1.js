async function ZD1(A) {
  let Q = V0().oauthAccount?.accountUuid;
  let Z = vI(A);
  if (!Q || !Z) {
    return;
  }
  let G = `${t6().BASE_API_URL}/api/claude_cli_profile`;
  try {
    return (await GB.get(G, {
      headers: {
        "x-api-key": Z,
        "anthropic-beta": oi
      },
      params: {
        account_uuid: Q
      }
    })).data;
  } catch (Y) {
    w1(Y);
  }
}