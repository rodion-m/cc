async getPromptForCommand(A, B) {
    let Q = q_(tU5);
    let Z = oo(Q.frontmatter["allowed-tools"]);
    let G = B.getToolPermissionContext();
    return [{
      type: "text",
      text: await x01(Q.content, {
        ...B,
        getToolPermissionContext() {
          return {
            ...G,
            alwaysAllowRules: {
              ...G.alwaysAllowRules,
              command: Z
            }
          };
        }
      }, "security-review")
    }];
  }