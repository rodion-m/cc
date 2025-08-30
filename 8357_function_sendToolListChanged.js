async sendToolListChanged() {
    return this.notification({
      method: "notifications/tools/list_changed"
    });
  }