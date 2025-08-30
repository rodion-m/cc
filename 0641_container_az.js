class az extends dI {
  constructor() {
    super(...arguments);
    this.models = new v71(this._client);
    this.messages = new Bt(this._client);
    this.files = new x71(this._client);
  }
}