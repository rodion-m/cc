function mr2(A, B) {
  let Q = IN6.safeParse(A);
  if (!Q.success) {
    return false;
  }
  let Z = Q.data;
  if (B.port !== undefined && B.port !== Z.port) {
    return false;
  }
  if (B.host === "localhost") {
    return Z.host === "localhost" || Z.host === "127.0.0.1" || Z.host === "::1" || Z.host.endsWith(".localhost");
  }
  if (Qe(B.host)) {
    return Z.host === B.host;
  }
  if (B.host.includes("*")) {
    let I = B.host.replace(/\\/g, "\\\\").replace(/\./g, "\\.").replace(/\*/g, ".*");
    try {
      return new RegExp(`^${I}$`, "i").test(Z.host);
    } catch {
      return Z.host === B.host;
    }
  }
  let G = Z.host.toLowerCase();
  let Y = B.host.toLowerCase();
  return G === Y;
}