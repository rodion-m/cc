async function mVA(A, B, Q, Z, G = false, Y) {
  let I = {
    grant_type: "authorization_code",
    code: A,
    redirect_uri: G ? t6().MANUAL_REDIRECT_URL : `http://localhost:${Z}/callback`,
    client_id: t6().CLIENT_ID,
    code_verifier: Q,
    state: B
  };
  if (Y !== undefined) {
    I.expires_in = Y;
  }
  let W = await GB.post(t6().TOKEN_URL, I, {
    headers: {
      "Content-Type": "application/json"
    }
  });
  if (W.status !== 200) {
    throw new Error(W.status === 401 ? "Authentication failed: Invalid authorization code" : `Token exchange failed (${W.status}): ${W.statusText}`);
  }
  return W.data;
}