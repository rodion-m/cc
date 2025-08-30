async getPromptForCommand(A) {
    return [{
      type: "text",
      text: `Create a Task with subagent_type "statusline-setup" and the prompt "${A.trim() || "Configure my statusLine from my shell PS1 configuration"}"`
    }];
  }