calculateNonstreamingTimeout(A, B) {
    if (A * 3600000 / 128000 > 600000 || B != null && A > B) {
      throw new LQ("Streaming is required for operations that may take longer than 10 minutes. See https://github.com/anthropics/anthropic-sdk-typescript#long-requests for more details");
    }
    return 600000;
  }