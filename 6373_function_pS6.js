function pS6(A) {
  let B = b1B.parse(A, W => `$${W}`).map(W => {
    if (typeof W !== "string") {
      W = W;
      if (W.op === "glob") {
        return W.pattern;
      }
    }
    return W;
  });
  if (B.some(W => typeof W !== "string")) {
    return false;
  }
  let Z = B;
  if (Z.length === 0) {
    return false;
  }
  let G;
  let Y = 0;
  for (let [W] of Object.entries(v1B)) {
    let J = W.split(" ");
    if (Z.length >= J.length) {
      let X = true;
      for (let F = 0; F < J.length; F++) {
        if (Z[F] !== J[F]) {
          X = false;
          break;
        }
      }
      if (X) {
        G = v1B[W];
        Y = J.length;
        break;
      }
    }
  }
  if (!G) {
    return false;
  }
  if (Z[0] === "git" && Z[1] === "ls-remote") {
    for (let W = 2; W < Z.length; W++) {
      let J = Z[W];
      if (J && !J.startsWith("-")) {
        if (J.includes("://")) {
          return false;
        }
        if (J.includes("@") && J.includes(":")) {
          return false;
        }
        if (J.includes("$")) {
          return false;
        }
      }
    }
  }
  let I = Y;
  while (I < Z.length) {
    let W = Z[I];
    if (!W) {
      I++;
      continue;
    }
    if (Z[0] === "xargs" && (!W.startsWith("-") || W === "--")) {
      if (W === "--" && I + 1 < Z.length) {
        I++;
        W = Z[I];
      }
      if (W && cS6.includes(W)) {
        break;
      }
      return false;
    }
    if (W === "--") {
      I++;
      break;
    }
    if (W.startsWith("-") && W.length > 1 && x1B.test(W)) {
      let [J, ...X] = W.split("=");
      let F = X.join("=");
      if (!J) {
        return false;
      }
      let V = G.safeFlags[J];
      if (!V) {
        if (Z[0] === "git" && J.match(/^-\d+$/)) {
          I++;
          continue;
        }
        if (J.startsWith("-") && !J.startsWith("--") && J.length > 2) {
          for (let K = 1; K < J.length; K++) {
            let H = "-" + J[K];
            if (!G.safeFlags[H]) {
              return false;
            }
          }
          I++;
          continue;
        } else {
          return false;
        }
      }
      if (V === "none") {
        if (F) {
          return false;
        }
        I++;
      } else {
        let K;
        if (F) {
          K = F;
          I++;
        } else {
          if (I + 1 >= Z.length || Z[I + 1] && Z[I + 1].startsWith("-") && Z[I + 1].length > 1 && x1B.test(Z[I + 1])) {
            return false;
          }
          K = Z[I + 1] || "";
          I += 2;
        }
        if (!lS6(K, V)) {
          return false;
        }
      }
    } else {
      I++;
    }
  }
  if (G.regex && !G.regex.test(A)) {
    return false;
  }
  if (!G.regex && /`/.test(A)) {
    return false;
  }
  if (G.additionalCommandIsDangerousCallback && G.additionalCommandIsDangerousCallback(A)) {
    return false;
  }
  return true;
}