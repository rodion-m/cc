async function b_6(A, {
  metadata: B,
  clientInformation: Q,
  refreshToken: Z,
  resource: G,
  addClientAuthentication: Y,
  fetchFn: I
}) {
  let J = "refresh_token";
  let X;
  if (B) {
    X = new URL(B.token_endpoint);
    if (B.grant_types_supported && !B.grant_types_supported.includes("refresh_token")) {
      throw new Error("Incompatible auth server: does not support grant type refresh_token");
    }
  } else {
    X = new URL("/token", A);
  }
  let F = new Headers({
    "Content-Type": "application/x-www-form-urlencoded"
  });
  let V = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: Z
  });
  if (Y) {
    Y(F, V, A, B);
  } else {
    let H = B?.token_endpoint_auth_methods_supported ?? [];
    let z = l2B(Q, H);
    p2B(z, Q, F, V);
  }
  if (G) {
    V.set("resource", G.href);
  }
  let K = await (I ?? fetch)(X, {
    method: "POST",
    headers: F,
    body: V
  });
  if (!K.ok) {
    throw await PD0(K);
  }
  return RD0.parse({
    refresh_token: Z,
    ...(await K.json())
  });
}