ya2 => {
  Object.defineProperty(ya2, "__esModule", {
    value: true
  });
  ya2.OAuthClientAuthHandler = undefined;
  ya2.getErrorFromOAuthErrorResponse = _$6;
  var Sa2 = X1("querystring");
  var y$6 = vt();
  var k$6 = ["PUT", "POST", "PATCH"];
  class ja2 {
    constructor(A) {
      this.clientAuthentication = A;
      this.crypto = y$6.createCrypto();
    }
    applyClientAuthenticationOptions(A, B) {
      this.injectAuthenticatedHeaders(A, B);
      if (!B) {
        this.injectAuthenticatedRequestBody(A);
      }
    }
    injectAuthenticatedHeaders(A, B) {
      if (B) {
        A.headers = A.headers || {};
        Object.assign(A.headers, {
          Authorization: `Bearer ${B}}`
        });
      } else if (this.clientAuthentication?.confidentialClientType === "basic") {
        A.headers = A.headers || {};
        let Z = this.clientAuthentication.clientId;
        let G = this.clientAuthentication.clientSecret || "";
        let Y = this.crypto.encodeBase64StringUtf8(`${Z}:${G}`);
        Object.assign(A.headers, {
          Authorization: `Basic ${Y}`
        });
      }
    }
    injectAuthenticatedRequestBody(A) {
      if (this.clientAuthentication?.confidentialClientType === "request-body") {
        let Q = (A.method || "GET").toUpperCase();
        if (k$6.indexOf(Q) !== -1) {
          let Z;
          let G = A.headers || {};
          for (let Y in G) {
            if (Y.toLowerCase() === "content-type" && G[Y]) {
              Z = G[Y].toLowerCase();
              break;
            }
          }
          if (Z === "application/x-www-form-urlencoded") {
            A.data = A.data || "";
            let Y = Sa2.parse(A.data);
            Object.assign(Y, {
              client_id: this.clientAuthentication.clientId,
              client_secret: this.clientAuthentication.clientSecret || ""
            });
            A.data = Sa2.stringify(Y);
          } else if (Z === "application/json") {
            A.data = A.data || {};
            Object.assign(A.data, {
              client_id: this.clientAuthentication.clientId,
              client_secret: this.clientAuthentication.clientSecret || ""
            });
          } else {
            throw new Error(`${Z} content-types are not supported with ${this.clientAuthentication.confidentialClientType} client authentication`);
          }
        } else {
          throw new Error(`${Q} HTTP method does not support ${this.clientAuthentication.confidentialClientType} client authentication`);
        }
      }
    }
    static get RETRY_CONFIG() {
      return {
        retry: true,
        retryConfig: {
          httpMethodsToRetry: ["GET", "PUT", "POST", "HEAD", "OPTIONS", "DELETE"]
        }
      };
    }
  }
  ya2.OAuthClientAuthHandler = ja2;
  function _$6(A, B) {
    let {
      error: Q,
      error_description: Z,
      error_uri: G
    } = A;
    let Y = `Error code ${Q}`;
    if (typeof Z !== "undefined") {
      Y += `: ${Z}`;
    }
    if (typeof G !== "undefined") {
      Y += ` - ${G}`;
    }
    let I = new Error(Y);
    if (B) {
      let W = Object.keys(B);
      if (B.stack) {
        W.push("stack");
      }
      W.forEach(J => {
        if (J !== "message") {
          Object.defineProperty(I, J, {
            value: B[J],
            writable: false,
            enumerable: true
          });
        }
      });
    }
    return I;
  }
}