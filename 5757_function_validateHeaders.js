validateHeaders({
    values: A,
    nulls: B
  }) {
    if (this.apiKey && A.get("x-api-key")) {
      return;
    }
    if (B.has("x-api-key")) {
      return;
    }
    if (this.authToken && A.get("authorization")) {
      return;
    }
    if (B.has("authorization")) {
      return;
    }
    throw new Error("Could not resolve authentication method. Expected either apiKey or authToken to be set. Or for one of the \"X-Api-Key\" or \"Authorization\" headers to be explicitly omitted");
  }