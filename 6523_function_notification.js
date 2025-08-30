async notification(A, B) {
    if (!this._transport) {
      throw new Error("Not connected");
    }
    this.assertNotificationCapability(A.method);
    if ((this._options?.debouncedNotificationMethods ?? []).includes(A.method) && !A.params && !B?.relatedRequestId) {
      if (this._pendingDebouncedNotifications.has(A.method)) {
        return;
      }
      this._pendingDebouncedNotifications.add(A.method);
      Promise.resolve().then(() => {
        var W;
        this._pendingDebouncedNotifications.delete(A.method);
        if (!this._transport) {
          return;
        }
        let J = {
          ...A,
          jsonrpc: "2.0"
        };
        if ((W = this._transport) !== null && W !== undefined) {
          W.send(J, B).catch(X => this._onerror(X));
        }
      });
      return;
    }
    let I = {
      ...A,
      jsonrpc: "2.0"
    };
    await this._transport.send(I, B);
  }