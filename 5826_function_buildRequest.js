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