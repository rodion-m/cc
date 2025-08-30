function TW1(A, B, Q, Z) {
  let G = {
    type: "permissionPromptTool",
    permissionPromptToolName: B.name,
    toolResult: A
  };
  if (A.behavior === "allow") {
    if (A.updatedPermissions) {
      Z.setToolPermissionContext(Wh(Z.getToolPermissionContext(), A.updatedPermissions));
      Mz1(A.updatedPermissions);
    }
    return {
      ...A,
      decisionReason: G
    };
  } else if (A.behavior === "deny" && A.interrupt) {
    Z.abortController.abort();
  }
  return {
    ...A,
    decisionReason: G
  };
}