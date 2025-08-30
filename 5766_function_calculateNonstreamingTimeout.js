_calculateNonstreamingTimeout(A) {
    if (A * 3600 / 128000 > 600) {
      throw new LQ("Streaming is required for operations that may take longer than 10 minutes. See https://github.com/anthropics/anthropic-sdk-typescript#streaming-responses for more details");
    }
    return 600000;
  }