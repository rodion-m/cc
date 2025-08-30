createHookCallback(A) {
    return {
      type: "callback",
      callback: async (B, Q, Z) => {
        try {
          return await this.sendRequest({
            subtype: "hook_callback",
            callback_id: A,
            input: B,
            tool_use_id: Q || undefined
          }, O_1, Z);
        } catch (G) {
          console.error(`Error in hook callback ${A}:`, G);
          return {};
        }
      }
    };
  }