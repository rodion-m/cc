async checkPermissions({
    command: A
  }, B) {
    let {
      commandName: Q
    } = PS(A) || {
      commandName: "unknown"
    };
    let Z = B.getToolPermissionContext();
    let G = X => {
      if (X === A) {
        return true;
      }
      if (X.endsWith(":*")) {
        let F = X.slice(0, -2);
        return A.startsWith(F);
      }
      return false;
    };
    let Y = M$(Z, ZA1, "deny");
    for (let [X, F] of Y.entries()) {
      if (G(X)) {
        return {
          behavior: "deny",
          message: "Slash command execution blocked by permission rules",
          decisionReason: {
            type: "rule",
            rule: F
          }
        };
      }
    }
    let I = M$(Z, ZA1, "allow");
    for (let [X, F] of I.entries()) {
      if (G(X)) {
        return {
          behavior: "allow",
          updatedInput: {
            command: A
          },
          decisionReason: {
            type: "rule",
            rule: F
          }
        };
      }
    }
    let W = [{
      type: "addRules",
      rules: [{
        toolName: bd,
        ruleContent: A
      }],
      behavior: "allow",
      destination: "localSettings"
    }];
    let J = A.indexOf(" ");
    if (J > 0) {
      let X = A.substring(0, J);
      W.push({
        type: "addRules",
        rules: [{
          toolName: bd,
          ruleContent: `${X}:*`
        }],
        behavior: "allow",
        destination: "localSettings"
      });
    }
    return {
      behavior: "ask",
      message: `Execute slash command: /${Q}`,
      decisionReason: undefined,
      suggestions: W
    };
  }