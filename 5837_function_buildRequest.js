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