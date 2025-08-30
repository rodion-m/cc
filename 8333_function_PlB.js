function PlB() {
  if (!ts1.includes(JQ())) {
    throw new Error("Unsupported platform - Claude Desktop integration only works on macOS and WSL.");
  }
  try {
    let A = DP5();
    if (!M1().existsSync(A)) {
      return {};
    }
    let B = M1().readFileSync(A, {
      encoding: "utf8"
    });
    let Q = S3(B);
    if (!Q || typeof Q !== "object") {
      return {};
    }
    let Z = Q.mcpServers;
    if (!Z || typeof Z !== "object") {
      return {};
    }
    let G = {};
    for (let [Y, I] of Object.entries(Z)) {
      if (!I || typeof I !== "object") {
        continue;
      }
      let W = ur1.safeParse(I);
      if (W.success) {
        G[Y] = W.data;
      }
    }
    return G;
  } catch (A) {
    w1(A instanceof Error ? A : new Error(String(A)));
    return {};
  }
}