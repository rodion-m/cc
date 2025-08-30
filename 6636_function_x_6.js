async function x_6(A, {
  metadata: B,
  clientInformation: Q,
  redirectUrl: Z,
  scope: G,
  state: Y,
  resource: I
}) {
  let X;
  if (B) {
    X = new URL(B.authorization_endpoint);
    if (!B.response_types_supported.includes("code")) {
      throw new Error("Incompatible auth server: does not support response type code");
    }
    if (!B.code_challenge_methods_supported || !B.code_challenge_methods_supported.includes("S256")) {
      throw new Error("Incompatible auth server: does not support code challenge method S256");
    }
  } else {
    X = new URL("/authorize", A);
  }
  let F = await OD0();
  let V = F.code_verifier;
  let K = F.code_challenge;
  X.searchParams.set("response_type", "code");
  X.searchParams.set("client_id", Q.client_id);
  X.searchParams.set("code_challenge", K);
  X.searchParams.set("code_challenge_method", "S256");
  X.searchParams.set("redirect_uri", String(Z));
  if (Y) {
    X.searchParams.set("state", Y);
  }
  if (G) {
    X.searchParams.set("scope", G);
  }
  if (G === null || G === undefined ? undefined : G.includes("offline_access")) {
    X.searchParams.append("prompt", "consent");
  }
  if (I) {
    X.searchParams.set("resource", I.href);
  }
  return {
    authorizationUrl: X,
    codeVerifier: V
  };
}