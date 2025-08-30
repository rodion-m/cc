static generate(A, B, Q, Z) {
    if (!A || !Z) {
      return new Jw({
        message: Q,
        cause: $71(B)
      });
    }
    let G = B;
    if (A === 400) {
      return new w71(A, G, Q, Z);
    }
    if (A === 401) {
      return new q71(A, G, Q, Z);
    }
    if (A === 403) {
      return new N71(A, G, Q, Z);
    }
    if (A === 404) {
      return new L71(A, G, Q, Z);
    }
    if (A === 409) {
      return new M71(A, G, Q, Z);
    }
    if (A === 422) {
      return new O71(A, G, Q, Z);
    }
    if (A === 429) {
      return new R71(A, G, Q, Z);
    }
    if (A >= 500) {
      return new T71(A, G, Q, Z);
    }
    return new F4(A, G, Q, Z);
  }