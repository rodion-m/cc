constructor() {
    super(...arguments);
    this.batches = new s71(this._client);
  }