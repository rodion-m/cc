async function n2B(A, {
  authorizationServerUrl: B,
  protocolVersion: Q
} = {}, Z = fetch) {
  if (typeof A === "string") {
    A = new URL(A);
  }
  if (!B) {
    B = A;
  }
  if (typeof B === "string") {
    B = new URL(B);
  }
  if (Q === null || Q === undefined) {
    Q = hP;
  }
  let G = await i2B(B, "oauth-authorization-server", Z, {
    protocolVersion: Q,
    metadataServerUrl: B
  });
  if (!G || G.status === 404) {
    return;
  }
  if (!G.ok) {
    throw new Error(`HTTP ${G.status} trying to load well-known OAuth metadata`);
  }
  return Kk1.parse(await G.json());
}