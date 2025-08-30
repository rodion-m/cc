async function tD0(A, B) {
  let Z = Kz().read();
  if (!Z?.mcpOAuth) {
    return;
  }
  let G = Ym(A, B);
  let Y = Z.mcpOAuth[G];
  if (!Y?.accessToken) {
    $2(A, "No tokens to revoke");
    return;
  }
  try {
    let I = await n2B(B.url);
    if (!I?.revocation_endpoint) {
      $2(A, "Server does not support token revocation");
      return;
    }
    $2(A, "Revoking tokens on server");
    $2(A, `Revocation endpoint: ${I.revocation_endpoint}`);
    let W = new URLSearchParams();
    W.set("token", Y.accessToken);
    W.set("token_type_hint", "access_token");
    if (Y.clientId) {
      W.set("client_id", Y.clientId);
    }
    await GB.post(I.revocation_endpoint, W, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${Y.accessToken}`
      }
    });
    $2(A, "Successfully revoked access token");
    if (Y.refreshToken) {
      let J = new URLSearchParams();
      J.set("token", Y.refreshToken);
      J.set("token_type_hint", "refresh_token");
      if (Y.clientId) {
        J.set("client_id", Y.clientId);
      }
      await GB.post(I.revocation_endpoint, J, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${Y.accessToken}`
        }
      });
      $2(A, "Successfully revoked refresh token");
    }
  } catch (I) {
    if (GB.isAxiosError(I) && I.response) {
      $2(A, `Failed to revoke tokens on server: ${I.message}, Status: ${I.response.status}, Data: ${JSON.stringify(I.response.data)}`);
    } else {
      $2(A, `Failed to revoke tokens on server: ${I}`);
    }
  }
  GQB(A, B);
}