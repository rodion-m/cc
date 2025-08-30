function Zv0(A, B, Q) {
  let Z = B;
  if (!Z && Z !== false) {
    let G = Bv0.default.getProxyForUrl(Q);
    if (G) {
      Z = new URL(G);
    }
  }
  if (Z) {
    if (Z.username) {
      Z.auth = (Z.username || "") + ":" + (Z.password || "");
    }
    if (Z.auth) {
      if (Z.auth.username || Z.auth.password) {
        Z.auth = (Z.auth.username || "") + ":" + (Z.auth.password || "");
      }
      let Y = Buffer.from(Z.auth, "utf8").toString("base64");
      A.headers["Proxy-Authorization"] = "Basic " + Y;
    }
    A.headers.host = A.hostname + (A.port ? ":" + A.port : "");
    let G = Z.hostname || Z.host;
    A.hostname = G;
    A.host = G;
    A.port = Z.port;
    A.path = Q;
    if (Z.protocol) {
      A.protocol = Z.protocol.includes(":") ? Z.protocol : `${Z.protocol}:`;
    }
  }
  A.beforeRedirects.proxy = function G(Y) {
    Zv0(Y, B, Y.href);
  };
}