renderToolUseErrorMessage(A, {
    progressMessagesForMessage: B,
    tools: Q,
    verbose: Z
  }) {
    return iQ.createElement(iQ.Fragment, null, this.renderToolUseProgressMessage(B, {
      tools: Q,
      verbose: Z
    }), iQ.createElement(z5, {
      result: A,
      verbose: Z
    }));
  }