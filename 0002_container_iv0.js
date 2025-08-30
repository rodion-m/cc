class iv0 {
    constructor(A, B, Q, Z) {
      this.customUrl = null;
      this.fallbackUrls = null;
      this.endpoint = A;
      this.endpointDnsKey = E4Q[A];
      if (B) {
        this.customUrl = B;
      }
      if (!B && Q) {
        this.customUrl = Q.endsWith("/") ? `${Q}${A}` : `${Q}/${A}`;
      }
      if (Z) {
        this.fallbackUrls = Z;
      }
      let G = pX1.NetworkDefault[A];
      this.defaultUrl = `${G}/${A}`;
    }
    getUrl() {
      return this.customUrl ?? this.defaultUrl;
    }
  }