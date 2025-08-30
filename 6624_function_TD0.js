async function TD0(A, {
  serverUrl: B,
  authorizationCode: Q,
  scope: Z,
  resourceMetadataUrl: G,
  fetchFn: Y
}) {
  let I;
  let W;
  try {
    I = await S_6(B, {
      resourceMetadataUrl: G
    }, Y);
    if (I.authorization_servers && I.authorization_servers.length > 0) {
      W = I.authorization_servers[0];
    }
  } catch (D) {}
  if (!W) {
    W = B;
  }
  let J = await P_6(B, A, I);
  let X = await __6(W, {
    fetchFn: Y
  });
  let F = await Promise.resolve(A.clientInformation());
  if (!F) {
    if (Q !== undefined) {
      throw new Error("Existing OAuth client information is required when exchanging an authorization code");
    }
    if (!A.saveClientInformation) {
      throw new Error("OAuth client information must be saveable for dynamic registration");
    }
    let D = await f_6(W, {
      metadata: X,
      clientMetadata: A.clientMetadata,
      fetchFn: Y
    });
    await A.saveClientInformation(D);
    F = D;
  }
  if (Q !== undefined) {
    let D = await A.codeVerifier();
    let C = await v_6(W, {
      metadata: X,
      clientInformation: F,
      authorizationCode: Q,
      codeVerifier: D,
      redirectUri: A.redirectUrl,
      resource: J,
      addClientAuthentication: A.addClientAuthentication,
      fetchFn: Y
    });
    await A.saveTokens(C);
    return "AUTHORIZED";
  }
  let V = await A.tokens();
  if (V?.refresh_token) {
    try {
      let D = await b_6(W, {
        metadata: X,
        clientInformation: F,
        refreshToken: V.refresh_token,
        resource: J,
        addClientAuthentication: A.addClientAuthentication,
        fetchFn: Y
      });
      await A.saveTokens(D);
      return "AUTHORIZED";
    } catch (D) {
      if (!(D instanceof aI) || D instanceof bx) ;else {
        throw D;
      }
    }
  }
  let K = A.state ? await A.state() : undefined;
  let {
    authorizationUrl: H,
    codeVerifier: z
  } = await x_6(W, {
    metadata: X,
    clientInformation: F,
    state: K,
    redirectUrl: A.redirectUrl,
    scope: Z || A.clientMetadata.scope,
    resource: J
  });
  await A.saveCodeVerifier(z);
  await A.redirectToAuthorization(H);
  return "REDIRECT";
}