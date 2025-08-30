function l61(A) {
  return (B, Q, Z) => {
    if (typeof Q === "function") {
      Z = Q;
      Q = null;
    }
    if (!B || typeof B !== "string" && typeof B !== "object" && !(B instanceof URL)) {
      throw new Fq1("invalid url");
    }
    if (Q != null && typeof Q !== "object") {
      throw new Fq1("invalid opts");
    }
    if (Q && Q.path != null) {
      if (typeof Q.path !== "string") {
        throw new Fq1("invalid opts.path");
      }
      let I = Q.path;
      if (!Q.path.startsWith("/")) {
        I = `/${I}`;
      }
      B = new URL(Vq1.parseOrigin(B).origin + I);
    } else {
      if (!Q) {
        Q = typeof B === "object" ? B : {};
      }
      B = Vq1.parseURL(B);
    }
    let {
      agent: G,
      dispatcher: Y = PJ4()
    } = Q;
    if (G) {
      throw new Fq1("unsupported opts.agent. Did you mean opts.client?");
    }
    return A.call(Y, {
      ...Q,
      origin: B.origin,
      path: B.search ? `${B.pathname}${B.search}` : B.pathname,
      method: Q.method || (Q.body ? "PUT" : "GET")
    }, Z);
  };
}