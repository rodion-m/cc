async function __6(A, {
  fetchFn: B = fetch,
  protocolVersion: Q = hP
} = {}) {
  var Z;
  let G = {
    "MCP-Protocol-Version": Q
  };
  let Y = k_6(A);
  for (let {
    url: I,
    type: W
  } of Y) {
    let J = await SD0(I, G, B);
    if (!J) {
      continue;
    }
    if (!J.ok) {
      if (J.status >= 400 && J.status < 500) {
        continue;
      }
      throw new Error(`HTTP ${J.status} trying to load ${W === "oauth" ? "OAuth" : "OpenID provider"} metadata from ${I}`);
    }
    if (W === "oauth") {
      return Kk1.parse(await J.json());
    } else {
      let X = h2B.parse(await J.json());
      if (!((Z = X.code_challenge_methods_supported) === null || Z === undefined ? undefined : Z.includes("S256"))) {
        throw new Error(`Incompatible OIDC provider at ${I}: does not support S256 code challenge method required by MCP specification`);
      }
      return X;
    }
  }
  return;
}