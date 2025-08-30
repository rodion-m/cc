static #E(A, B, Q, Z) {
    let G = false;
    let Y = false;
    let I = -1;
    let W = false;
    if (B.type === null) {
      let K = Q;
      let H = "";
      while (K < A.length) {
        let z = A.charAt(K++);
        if (G || z === "\\") {
          G = !G;
          H += z;
          continue;
        }
        if (Y) {
          if (K === I + 1) {
            if (z === "^" || z === "!") {
              W = true;
            }
          } else if (z === "]" && (K !== I + 2 || !W)) {
            Y = false;
          }
          H += z;
          continue;
        } else if (z === "[") {
          Y = true;
          I = K;
          W = false;
          H += z;
          continue;
        }
        if (!Z.noext && m5A(z) && A.charAt(K) === "(") {
          B.push(H);
          H = "";
          let D = new MJ(z, B);
          K = MJ.#E(A, D, K, Z);
          B.push(D);
          continue;
        }
        H += z;
      }
      B.push(H);
      return K;
    }
    let J = Q + 1;
    let X = new MJ(null, B);
    let F = [];
    let V = "";
    while (J < A.length) {
      let K = A.charAt(J++);
      if (G || K === "\\") {
        G = !G;
        V += K;
        continue;
      }
      if (Y) {
        if (J === I + 1) {
          if (K === "^" || K === "!") {
            W = true;
          }
        } else if (K === "]" && (J !== I + 2 || !W)) {
          Y = false;
        }
        V += K;
        continue;
      } else if (K === "[") {
        Y = true;
        I = J;
        W = false;
        V += K;
        continue;
      }
      if (m5A(K) && A.charAt(J) === "(") {
        X.push(V);
        V = "";
        let H = new MJ(K, X);
        X.push(H);
        J = MJ.#E(A, H, J, Z);
        continue;
      }
      if (K === "|") {
        X.push(V);
        V = "";
        F.push(X);
        X = new MJ(null, B);
        continue;
      }
      if (K === ")") {
        if (V === "" && B.#Z.length === 0) {
          B.#W = true;
        }
        X.push(V);
        V = "";
        B.push(...F, X);
        return J;
      }
      V += K;
    }
    B.type = null;
    B.#B = undefined;
    B.#Z = [A.substring(Q - 1)];
    return J;
  }