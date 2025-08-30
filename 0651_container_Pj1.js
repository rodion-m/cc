class Pj1 extends F7 {
  constructor({
    baseURL: A = Rj1("ANTHROPIC_VERTEX_BASE_URL"),
    region: B = Rj1("CLOUD_ML_REGION") ?? null,
    projectId: Q = Rj1("ANTHROPIC_VERTEX_PROJECT_ID") ?? null,
    ...Z
  } = {}) {
    if (!B) {
      throw new Error("No region was given. The client should be instantiated with the `region` option or the `CLOUD_ML_REGION` environment variable should be set.");
    }
    super({
      baseURL: A || (B === "global" ? "https://aiplatform.googleapis.com/v1" : `https://${B}-aiplatform.googleapis.com/v1`),
      ...Z
    });
    this.messages = qq6(this);
    this.beta = Nq6(this);
    this.region = B;
    this.projectId = Q;
    this.accessToken = Z.accessToken ?? null;
    if (Z.authClient && Z.googleAuth) {
      throw new Error("You cannot provide both `authClient` and `googleAuth`. Please provide only one of them.");
    } else if (Z.authClient) {
      this._authClientPromise = Promise.resolve(Z.authClient);
    } else {
      this._auth = Z.googleAuth ?? new ss2.GoogleAuth({
        scopes: "https://www.googleapis.com/auth/cloud-platform"
      });
      this._authClientPromise = this._auth.getClient();
    }
  }
  validateHeaders() {}
  async prepareOptions(A) {
    let B = await this._authClientPromise;
    let Q = await B.getRequestHeaders();
    let Z = B.projectId ?? Q["x-goog-user-project"];
    if (!this.projectId && Z) {
      this.projectId = Z;
    }
    A.headers = as2([Q, A.headers]);
  }
  async buildRequest(A) {
    if (Tj1(A.body)) {
      A.body = {
        ...A.body
      };
    }
    if (Tj1(A.body)) {
      if (!A.body.anthropic_version) {
        A.body.anthropic_version = $q6;
      }
    }
    if (wq6.has(A.path) && A.method === "post") {
      if (!this.projectId) {
        throw new Error("No projectId was given and it could not be resolved from credentials. The client should be instantiated with the `projectId` option or the `ANTHROPIC_VERTEX_PROJECT_ID` environment variable should be set.");
      }
      if (!Tj1(A.body)) {
        throw new Error("Expected request body to be an object for post /v1/messages");
      }
      let B = A.body.model;
      A.body.model = undefined;
      let Z = A.body.stream ?? false ? "streamRawPredict" : "rawPredict";
      A.path = `/projects/${this.projectId}/locations/${this.region}/publishers/anthropic/models/${B}:${Z}`;
    }
    if (A.path === "/v1/messages/count_tokens" || A.path == "/v1/messages/count_tokens?beta=true" && A.method === "post") {
      if (!this.projectId) {
        throw new Error("No projectId was given and it could not be resolved from credentials. The client should be instantiated with the `projectId` option or the `ANTHROPIC_VERTEX_PROJECT_ID` environment variable should be set.");
      }
      A.path = `/projects/${this.projectId}/locations/${this.region}/publishers/anthropic/models/count-tokens:rawPredict`;
    }
    return super.buildRequest(A);
  }
}