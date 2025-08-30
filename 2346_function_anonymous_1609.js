ws2 => {
  Object.defineProperty(ws2, "__esModule", {
    value: true
  });
  ws2.ExternalAccountClient = undefined;
  var Lw6 = zx();
  var Mw6 = XK0();
  var Ow6 = HK0();
  var Rw6 = Oj1();
  class $s2 {
    constructor() {
      throw new Error("ExternalAccountClients should be initialized via: ExternalAccountClient.fromJSON(), directly via explicit constructors, eg. new AwsClient(options), new IdentityPoolClient(options), newPluggableAuthClientOptions, or via new GoogleAuth(options).getClient()");
    }
    static fromJSON(A, B) {
      if (A && A.type === Lw6.EXTERNAL_ACCOUNT_TYPE) {
        if (A.credential_source?.environment_id) {
          return new Ow6.AwsClient(A, B);
        } else if (A.credential_source?.executable) {
          return new Rw6.PluggableAuthClient(A, B);
        } else {
          return new Mw6.IdentityPoolClient(A, B);
        }
      } else {
        return null;
      }
    }
  }
  ws2.ExternalAccountClient = $s2;
}