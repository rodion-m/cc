async checkPermissions(A, B) {
    let Q = B.getToolPermissionContext();
    try {
      let {
        url: W
      } = A;
      let J = new URL(W);
      let X = `${J.hostname}${J.pathname}`;
      for (let F of ZgB) {
        if (X.startsWith(F)) {
          return {
            behavior: "allow",
            updatedInput: A,
            decisionReason: {
              type: "other",
              reason: "Preapproved host"
            }
          };
        }
      }
    } catch {}
    let Z = FN5(A);
    if (VM(Q.networkSandboxConfig) && !ur2(A.url, Q.networkSandboxConfig.allowedHosts)) {
      return {
        behavior: "deny",
        message: `${AW.name} is restricted to specific hosts. ${A.url} is not in the allowed list. Please run /status to see the allowed list.`,
        decisionReason: {
          type: "other",
          reason: "URL does not match any allowed hosts"
        }
      };
    }
    let G = M$(Q, AW, "deny").get(Z);
    if (G) {
      return {
        behavior: "deny",
        message: `${AW.name} denied access to ${Z}.`,
        decisionReason: {
          type: "rule",
          rule: G
        }
      };
    }
    let Y = M$(Q, AW, "ask").get(Z);
    if (Y) {
      return {
        behavior: "ask",
        message: `Claude requested permissions to use ${AW.name}, but you haven't granted it yet.`,
        decisionReason: {
          type: "rule",
          rule: Y
        }
      };
    }
    let I = M$(Q, AW, "allow").get(Z);
    if (I) {
      return {
        behavior: "allow",
        updatedInput: A,
        decisionReason: {
          type: "rule",
          rule: I
        }
      };
    }
    return {
      behavior: "ask",
      message: `Claude requested permissions to use ${AW.name}, but you haven't granted it yet.`
    };
  }