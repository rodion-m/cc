function mS6(A) {
  let B = [];
  let Q = A.match(/^\s*sed\s+/);
  if (!Q) {
    return B;
  }
  let Z = A.slice(Q[0].length);
  try {
    let G = Kz0.parse(Z);
    let Y = false;
    let I = false;
    for (let W = 0; W < G.length; W++) {
      let J = G[W];
      if (typeof J !== "string") {
        continue;
      }
      if (J === "-e" && W + 1 < G.length) {
        Y = true;
        let X = G[W + 1];
        if (typeof X === "string") {
          B.push(X);
          W++;
        }
        continue;
      }
      if (J.startsWith("-")) {
        continue;
      }
      if (!Y && !I) {
        B.push(J);
        I = true;
        continue;
      }
      break;
    }
  } catch (G) {
    throw new Error(`Failed to parse sed command: ${G instanceof Error ? G.message : "Unknown error"}`);
  }
  return B;
}