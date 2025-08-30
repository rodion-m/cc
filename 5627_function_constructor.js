constructor(A, B, Q) {
    super(A, B, async (Z, G) => new Q(Z, G.response, await CT1(Z, G), G.options));
  }