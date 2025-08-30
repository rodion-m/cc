constructor(A, B) {
    super(B);
    this._serverInfo = A;
    this._capabilities = B?.capabilities ?? {};
    this._instructions = B?.instructions;
    this.setRequestHandler(Oz0, Z => this._oninitialize(Z));
    this.setNotificationHandler(by1, () => {
      var Z;
      if ((Z = this.oninitialized) === null || Z === undefined) {
        return undefined;
      } else {
        return Z.call(this);
      }
    });
  }