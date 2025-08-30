function K9B(A, B, Q) {
  let Z = {};
  if (A.continue === false) {
    Z.preventContinuation = true;
    if (A.stopReason) {
      Z.stopReason = A.stopReason;
    }
  }
  if (A.decision) {
    switch (A.decision) {
      case "approve":
        Z.permissionBehavior = "allow";
        break;
      case "block":
        Z.permissionBehavior = "deny";
        Z.blockingError = {
          blockingError: A.reason || "Blocked by hook",
          command: B
        };
        break;
      default:
        throw new Error(`Unknown hook decision type: ${A.decision}. Valid types are: approve, block`);
    }
  }
  if (A.systemMessage) {
    Z.systemMessage = C7(A.systemMessage, "warning");
  }
  if (A.permissionDecision) {
    switch (A.permissionDecision) {
      case "allow":
        Z.permissionBehavior = "allow";
        break;
      case "deny":
        Z.permissionBehavior = "deny";
        Z.blockingError = {
          blockingError: A.reason || "Blocked by hook",
          command: B
        };
        break;
      case "ask":
        Z.permissionBehavior = "ask";
        break;
      default:
        throw new Error(`Unknown hook permissionDecision type: ${A.permissionDecision}. Valid types are: allow, deny, ask`);
    }
  }
  if (Z.permissionBehavior !== undefined && A.reason !== undefined) {
    Z.hookPermissionDecisionReason = A.reason;
  }
  if (A.hookSpecificOutput) {
    if (Q && A.hookSpecificOutput.hookEventName !== Q) {
      throw new Error(`Hook returned incorrect event name: expected '${Q}' but got '${A.hookSpecificOutput.hookEventName}'`);
    }
    switch (A.hookSpecificOutput.hookEventName) {
      case "PreToolUse":
        if (A.hookSpecificOutput.permissionDecision) {
          switch (A.hookSpecificOutput.permissionDecision) {
            case "allow":
              Z.permissionBehavior = "allow";
              break;
            case "deny":
              Z.permissionBehavior = "deny";
              Z.blockingError = {
                blockingError: A.hookSpecificOutput.permissionDecisionReason || A.reason || "Blocked by hook",
                command: B
              };
              break;
            case "ask":
              Z.permissionBehavior = "ask";
              break;
          }
        }
        Z.hookPermissionDecisionReason = A.hookSpecificOutput.permissionDecisionReason;
        break;
      case "UserPromptSubmit":
        Z.additionalContext = A.hookSpecificOutput.additionalContext;
        break;
      case "SessionStart":
        Z.additionalContext = A.hookSpecificOutput.additionalContext;
        break;
      case "PostToolUse":
        Z.additionalContext = A.hookSpecificOutput.additionalContext;
        break;
    }
  }
  return Z;
}