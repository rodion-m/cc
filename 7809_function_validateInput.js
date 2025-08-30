async validateInput(A) {
    let {
      query: B,
      allowed_domains: Q,
      blocked_domains: Z
    } = A;
    if (!B.length) {
      return {
        result: false,
        message: "Error: Missing query",
        errorCode: 1
      };
    }
    if (Q && Z) {
      return {
        result: false,
        message: "Error: Cannot specify both allowed_domains and blocked_domains in the same request",
        errorCode: 2
      };
    }
    return {
      result: true
    };
  }