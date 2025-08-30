setNotificationHandler(A, B) {
    this._notificationHandlers.set(A.shape.method.value, Q => Promise.resolve(B(A.parse(Q))));
  }