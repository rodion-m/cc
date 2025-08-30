async sendRootsListChanged() {
    return this.notification({
      method: "notifications/roots/list_changed"
    });
  }