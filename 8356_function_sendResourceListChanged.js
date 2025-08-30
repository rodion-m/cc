async sendResourceListChanged() {
    return this.notification({
      method: "notifications/resources/list_changed"
    });
  }