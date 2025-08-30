async *call({
    command: A
  }, B) {
    let Q = PS(A);
    if (!Q) {
      throw new Error(`Invalid slash command format: ${A}`);
    }
    let {
      commandName: Z,
      args: G
    } = Q;
    let Y = await GA1();
    if (!rI1(Z, Y)) {
      throw new Error(`Unknown slash command: ${Z}`);
    }
    let I = sv(Z, Y);
    if (!I) {
      throw new Error(`Could not load slash command: ${Z}`);
    }
    if (I.type !== "prompt") {
      throw new Error(`Slash command ${Z} is not a prompt-based command`);
    }
    let W = await VuB(Z, G, Y, B);
    if (!W.shouldQuery) {
      throw new Error("Command processing failed");
    }
    let J = W.allowedTools || [];
    let X = W.model;
    let F = W.maxThinkingTokens;
    yield {
      type: "result",
      data: {
        success: true,
        commandName: Z
      },
      newMessages: W.messages,
      contextModifier: V => {
        let K = V;
        if (J.length > 0) {
          let H = K.getToolPermissionContext();
          K = {
            ...K,
            getToolPermissionContext: () => ({
              ...H,
              alwaysAllowRules: {
                ...H.alwaysAllowRules,
                [`slash-command-${Z}`]: J
              }
            })
          };
        }
        if (X) {
          K = {
            ...K,
            options: {
              ...K.options,
              mainLoopModel: X
            }
          };
        }
        if (F !== undefined) {
          K = {
            ...K,
            options: {
              ...K.options,
              maxThinkingTokens: F
            }
          };
        }
        return K;
      }
    };
  }