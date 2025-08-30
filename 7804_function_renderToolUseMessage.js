renderToolUseMessage({
    query: A,
    allowed_domains: B,
    blocked_domains: Q
  }, {
    verbose: Z
  }) {
    if (!A) {
      return null;
    }
    let G = "";
    if (A) {
      G += `"${A}"`;
    }
    if (Z) {
      if (B && B.length > 0) {
        G += `, only allowing domains: ${B.join(", ")}`;
      }
      if (Q && Q.length > 0) {
        G += `, blocking domains: ${Q.join(", ")}`;
      }
    }
    return G;
  }