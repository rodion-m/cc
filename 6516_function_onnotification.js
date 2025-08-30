_onnotification(A) {
    let Q = this._notificationHandlers.get(A.method) ?? this.fallbackNotificationHandler;
    if (Q === undefined) {
      return;
    }
    Promise.resolve().then(() => Q(A)).catch(Z => this._onerror(new Error(`Uncaught error in notification handler: ${Z}`)));
  }