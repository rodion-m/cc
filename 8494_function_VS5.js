function VS5(A, B, Q, Z) {
  if (!Q.isBypassPermissionsModeAvailable && A.mode === "bypassPermissions") {
    Z.enqueue({
      type: "control_response",
      response: {
        subtype: "error",
        request_id: B,
        error: "Cannot set permission mode to bypassPermissions since it is not available"
      }
    });
    return Q;
  }
  Z.enqueue({
    type: "control_response",
    response: {
      subtype: "success",
      request_id: B,
      response: {
        mode: A.mode
      }
    }
  });
  return {
    ...Q,
    mode: A.mode
  };
}