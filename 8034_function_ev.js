function ev(A, {
  assistantMessage: {
    message: {
      id: B
    }
  }
}, Q) {
  uV({
    completion_type: A,
    event: Q,
    metadata: {
      language_name: "none",
      message_id: B,
      platform: dA.platform
    }
  });
}