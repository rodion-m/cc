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