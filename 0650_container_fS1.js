class fS1 extends F7 {
  constructor({
    awsRegion: A = OF0("AWS_REGION") ?? "us-east-1",
    baseURL: B = OF0("ANTHROPIC_BEDROCK_BASE_URL") ?? `https://bedrock-runtime.${A}.amazonaws.com`,
    awsSecretKey: Q = null,
    awsAccessKey: Z = null,
    awsSessionToken: G = null,
    providerChainResolver: Y = null,
    ...I
  } = {}) {
    super({
      baseURL: B,
      ...I
    });
    this.skipAuth = false;
    this.messages = SK6(this);
    this.completions = new n_(this);
    this.beta = jK6(this);
    this.awsSecretKey = Q;
    this.awsAccessKey = Z;
    this.awsRegion = A;
    this.awsSessionToken = G;
    this.skipAuth = I.skipAuth ?? false;
    this.providerChainResolver = Y;
  }
  validateHeaders() {}
  async prepareRequest(A, {
    url: B,
    options: Q
  }) {
    if (this.skipAuth) {
      return;
    }
    let Z = this.awsRegion;
    if (!Z) {
      throw new Error("Expected `awsRegion` option to be passed to the client or the `AWS_REGION` environment variable to be present");
    }
    let G = await tx2(A, {
      url: B,
      regionName: Z,
      awsAccessKey: this.awsAccessKey,
      awsSecretKey: this.awsSecretKey,
      awsSessionToken: this.awsSessionToken,
      fetchOptions: this.fetchOptions,
      providerChainResolver: this.providerChainResolver
    });
    A.headers = RF0([G, A.headers]).values;
  }
  async buildRequest(A) {
    A.__streamClass = bS1;
    if (_S1(A.body)) {
      A.body = {
        ...A.body
      };
    }
    if (_S1(A.body)) {
      if (!A.body.anthropic_version) {
        A.body.anthropic_version = TK6;
      }
      if (A.headers && !A.body.anthropic_beta) {
        let B = RF0([A.headers]).values.get("anthropic-beta");
        if (B != null) {
          A.body.anthropic_beta = B.split(",");
        }
      }
    }
    if (PK6.has(A.path) && A.method === "post") {
      if (!_S1(A.body)) {
        throw new Error("Expected request body to be an object for post /v1/messages");
      }
      let B = A.body.model;
      A.body.model = undefined;
      let Q = A.body.stream;
      A.body.stream = undefined;
      if (Q) {
        A.path = TF0`/model/${B}/invoke-with-response-stream`;
      } else {
        A.path = TF0`/model/${B}/invoke`;
      }
    }
    return super.buildRequest(A);
  }
}