nv0 => {
  Object.defineProperty(nv0, "__esModule", {
    value: true
  });
  nv0.UrlConfiguration = undefined;
  var pX1 = M21();
  var E4Q = {
    [pX1.Endpoint._initialize]: "i",
    [pX1.Endpoint._rgstr]: "e",
    [pX1.Endpoint._download_config_specs]: "d"
  };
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
  nv0.UrlConfiguration = iv0;
}