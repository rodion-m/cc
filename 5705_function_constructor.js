constructor() {
    super(...arguments);
    this.batches = new b71(this._client);
  }