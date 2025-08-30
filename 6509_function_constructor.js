constructor(A) {
    this._options = A;
    this._requestMessageId = 0;
    this._requestHandlers = new Map();
    this._requestHandlerAbortControllers = new Map();
    this._notificationHandlers = new Map();
    this._responseHandlers = new Map();
    this._progressHandlers = new Map();
    this._timeoutInfo = new Map();
    this._pendingDebouncedNotifications = new Set();
    this.setNotificationHandler(vy1, B => {
      let Q = this._requestHandlerAbortControllers.get(B.params.requestId);
      if (Q !== null && Q !== undefined) {
        Q.abort(B.params.reason);
      }
    });
    this.setNotificationHandler(hy1, B => {
      this._onprogress(B);
    });
    this.setRequestHandler(fy1, B => ({}));
  }