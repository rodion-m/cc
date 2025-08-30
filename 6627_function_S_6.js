async function S_6(A, B, Q = fetch) {
  let Z = await i2B(A, "oauth-protected-resource", Q, {
    protocolVersion: B?.protocolVersion,
    metadataUrl: B?.resourceMetadataUrl
  });
  if (!Z || Z.status === 404) {
    throw new Error("Resource server does not implement OAuth 2.0 Protected Resource Metadata.");
  }
  if (!Z.ok) {
    throw new Error(`HTTP ${Z.status} trying to load well-known OAuth protected resource metadata.`);
  }
  return f2B.parse(await Z.json());
}