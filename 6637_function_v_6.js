async function v_6(A, {
  metadata: B,
  clientInformation: Q,
  authorizationCode: Z,
  codeVerifier: G,
  redirectUri: Y,
  resource: I,
  addClientAuthentication: W,
  fetchFn: J
}) {
  let F = "authorization_code";
  let V = B?.token_endpoint ? new URL(B.token_endpoint) : new URL("/token", A);
  if (B?.grant_types_supported && !B.grant_types_supported.includes("authorization_code")) {
    throw new Error("Incompatible auth server: does not support grant type authorization_code");
  }
  let K = new Headers({
    "Content-Type": "application/x-www-form-urlencoded",
    Accept: "application/json"
  });
  let H = new URLSearchParams({
    grant_type: "authorization_code",
    code: Z,
    code_verifier: G,
    redirect_uri: String(Y)
  });
  if (W) {
    W(K, H, A, B);
  } else {
    let D = B?.token_endpoint_auth_methods_supported ?? [];
    let C = l2B(Q, D);
    p2B(C, Q, K, H);
  }
  if (I) {
    H.set("resource", I.href);
  }
  let z = await (J ?? fetch)(V, {
    method: "POST",
    headers: K,
    body: H
  });
  if (!z.ok) {
    throw await PD0(z);
  }
  return RD0.parse(await z.json());
}