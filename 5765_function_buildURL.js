buildURL(A, B, Q) {
    let Z = !kA(this, zJ0, "m", cy2).call(this) && Q || this.baseURL;
    let G = Yy2(A) ? new URL(A) : new URL(Z + (Z.endsWith("/") && A.startsWith("/") ? A.slice(1) : A));
    let Y = this.defaultQuery();
    if (!Iy2(Y)) {
      B = {
        ...Y,
        ...B
      };
    }
    if (typeof B === "object" && B && !Array.isArray(B)) {
      G.search = this.stringifyQuery(B);
    }
    return G.toString();
  }