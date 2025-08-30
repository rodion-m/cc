createCanUseTool() {
    return async (A, B, Q, Z, G) => {
      let Y = await O$(A, B, Q, Z, G);
      if (Y.behavior === "allow" || Y.behavior === "deny") {
        return Y;
      }
      try {
        let I = await this.sendRequest({
          subtype: "can_use_tool",
          tool_name: A.name,
          input: B,
          permission_suggestions: Y.suggestions
        }, bg1, Q.abortController.signal);
        return TW1(I, A, B, Q);
      } catch (I) {
        return TW1({
          behavior: "deny",
          message: `Tool permission request failed: ${I}`
        }, A, B, Q);
      }
    };
  }