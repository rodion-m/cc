async function BgB(A, B) {
  if (!YN5(A)) {
    throw new Error("Invalid URL");
  }
  QN5();
  let Q = Date.now();
  let Z = kh1.get(A);
  if (Z && Q - Z.timestamp < ehB) {
    return {
      bytes: Z.bytes,
      code: Z.code,
      codeText: Z.codeText,
      content: Z.content
    };
  }
  let G;
  let Y = A;
  try {
    G = new URL(A);
    if (G.protocol === "http:") {
      G.protocol = "https:";
      Y = G.toString();
    }
    let V = G.hostname;
    if (!g2().skipWebFetchPreflight) {
      switch ((await IN5(V)).status) {
        case "allowed":
          break;
        case "blocked":
          throw new gR0(V);
        case "check_failed":
          throw new uR0(V);
      }
    }
  } catch (V) {
    w1(V);
    if (V instanceof gR0 || V instanceof uR0) {
      throw V;
    }
  }
  let I = await AgB(Y, B.signal, WN5);
  if (JN5(I)) {
    return I;
  }
  let W = Buffer.from(I.data).toString("utf-8");
  let J = I.headers["content-type"] ?? "";
  let X = Buffer.byteLength(W);
  let F;
  if (J.includes("text/html")) {
    F = new thB.default().turndown(W);
  } else {
    F = W;
  }
  if (F.length > ohB) {
    F = F.substring(0, ohB) + "...[content truncated]";
  }
  kh1.set(A, {
    bytes: X,
    code: I.status,
    codeText: I.statusText,
    content: F,
    timestamp: Q
  });
  return {
    code: I.status,
    codeText: I.statusText,
    content: F,
    bytes: X
  };
}