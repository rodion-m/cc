async sendResourceUpdated(A) {
    return this.notification({
      method: "notifications/resources/updated",
      params: A
    });
  }