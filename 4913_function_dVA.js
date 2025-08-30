async function dVA(A) {
  let B = {
    grant_type: "refresh_token",
    refresh_token: A,
    client_id: t6().CLIENT_ID
  };
  try {
    let Q = await GB.post(t6().TOKEN_URL, B, {
      headers: {
        "Content-Type": "application/json"
      }
    });
    if (Q.status !== 200) {
      throw new Error(`Token refresh failed: ${Q.statusText}`);
    }
    let Z = Q.data;
    let {
      access_token: G,
      refresh_token: Y = A,
      expires_in: I
    } = Z;
    let W = Date.now() + I * 1000;
    let J = GD1(Z.scope);
    J1("tengu_oauth_token_refresh_success", {});
    let X = await vo1(G);
    return {
      accessToken: G,
      refreshToken: Y,
      expiresAt: W,
      scopes: J,
      subscriptionType: X
    };
  } catch (Q) {
    J1("tengu_oauth_token_refresh_failure", {});
    throw Q;
  }
}