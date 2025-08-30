On2 => {
  Object.defineProperty(On2, "__esModule", {
    value: true
  });
  On2.Compute = undefined;
  var $E6 = zw();
  var Ln2 = R31();
  var wE6 = uu();
  class Mn2 extends wE6.OAuth2Client {
    constructor(A = {}) {
      super(A);
      this.credentials = {
        expiry_date: 1,
        refresh_token: "compute-placeholder"
      };
      this.serviceAccountEmail = A.serviceAccountEmail || "default";
      this.scopes = Array.isArray(A.scopes) ? A.scopes : A.scopes ? [A.scopes] : [];
    }
    async refreshTokenNoCache(A) {
      let B = `service-accounts/${this.serviceAccountEmail}/token`;
      let Q;
      try {
        let G = {
          property: B
        };
        if (this.scopes.length > 0) {
          G.params = {
            scopes: this.scopes.join(",")
          };
        }
        Q = await Ln2.instance(G);
      } catch (G) {
        if (G instanceof $E6.GaxiosError) {
          G.message = `Could not refresh access token: ${G.message}`;
          this.wrapError(G);
        }
        throw G;
      }
      let Z = Q;
      if (Q && Q.expires_in) {
        Z.expiry_date = new Date().getTime() + Q.expires_in * 1000;
        delete Z.expires_in;
      }
      this.emit("tokens", Z);
      return {
        tokens: Z,
        res: null
      };
    }
    async fetchIdToken(A) {
      let B = `service-accounts/${this.serviceAccountEmail}/identity?format=full&audience=${A}`;
      let Q;
      try {
        let Z = {
          property: B
        };
        Q = await Ln2.instance(Z);
      } catch (Z) {
        if (Z instanceof Error) {
          Z.message = `Could not fetch ID token: ${Z.message}`;
        }
        throw Z;
      }
      return Q;
    }
    wrapError(A) {
      let B = A.response;
      if (B && B.status) {
        A.status = B.status;
        if (B.status === 403) {
          A.message = "A Forbidden error was returned while attempting to retrieve an access token for the Compute Engine built-in service account. This may be because the Compute Engine instance does not have the correct permission scopes specified: " + A.message;
        } else if (B.status === 404) {
          A.message = "A Not Found error was returned while attempting to retrieve an accesstoken for the Compute Engine built-in service account. This may be because the Compute Engine instance does not have any permission scopes specified: " + A.message;
        }
      }
    }
  }
  On2.Compute = Mn2;
}