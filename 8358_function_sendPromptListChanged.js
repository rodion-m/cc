async sendPromptListChanged() {
    return this.notification({
      method: "notifications/prompts/list_changed"
    });
  }