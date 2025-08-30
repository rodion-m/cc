function EP0(A) {
  return A.flatMap(B => {
    switch (B.type) {
      case "assistant":
        return [{
          type: "assistant",
          message: B.message,
          uuid: B.uuid,
          requestId: undefined,
          timestamp: new Date().toISOString()
        }];
      case "user":
        return [{
          type: "user",
          message: B.message,
          uuid: B.uuid ?? wA1(),
          timestamp: new Date().toISOString()
        }];
      default:
        return [];
    }
  });
}