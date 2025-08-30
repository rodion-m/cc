async validateInput(A) {
    let {
      url: B
    } = A;
    try {
      new URL(B);
    } catch {
      return {
        result: false,
        message: `Error: Invalid URL "${B}". The URL provided could not be parsed.`,
        meta: {
          reason: "invalid_url"
        },
        errorCode: 1
      };
    }
    return {
      result: true
    };
  }