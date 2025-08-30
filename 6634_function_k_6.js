function k_6(A) {
  let B = typeof A === "string" ? new URL(A) : A;
  let Q = B.pathname !== "/";
  let Z = [];
  if (!Q) {
    Z.push({
      url: new URL("/.well-known/oauth-authorization-server", B.origin),
      type: "oauth"
    });
    Z.push({
      url: new URL("/.well-known/openid-configuration", B.origin),
      type: "oidc"
    });
    return Z;
  }
  let G = B.pathname;
  if (G.endsWith("/")) {
    G = G.slice(0, -1);
  }
  Z.push({
    url: new URL(`/.well-known/oauth-authorization-server${G}`, B.origin),
    type: "oauth"
  });
  Z.push({
    url: new URL("/.well-known/oauth-authorization-server", B.origin),
    type: "oauth"
  });
  Z.push({
    url: new URL(`/.well-known/openid-configuration${G}`, B.origin),
    type: "oidc"
  });
  Z.push({
    url: new URL(`${G}/.well-known/openid-configuration`, B.origin),
    type: "oidc"
  });
  return Z;
}