function mf1(A, B) {
  switch (A.client.type) {
    case "connected":
      return {
        message: `Reconnected to ${B}.`,
        success: true
      };
    case "needs-auth":
      return {
        message: `${B} requires authentication. Use the 'Authenticate' option.`,
        success: false
      };
    case "failed":
      return {
        message: `Failed to reconnect to ${B}.`,
        success: false
      };
    default:
      return {
        message: `Unknown result when reconnecting to ${B}.`,
        success: false
      };
  }
}