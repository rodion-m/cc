function C7(A, B, Q, Z) {
  return {
    type: "system",
    content: A,
    isMeta: false,
    timestamp: new Date().toISOString(),
    uuid: ux(),
    toolUseID: Q,
    level: B,
    ...(Z && {
      preventContinuation: Z
    })
  };
}